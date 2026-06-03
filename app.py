from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
# pyrefly: ignore [missing-import]
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from flask_mail import Mail, Message
from models import db, User, History, UserSession
import os
import json
from itsdangerous import URLSafeTimedSerializer
from datetime import datetime

# Load .env if present
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

app = Flask(__name__)
app.config['SECRET_KEY'] = 'thermoflow_super_secret_key_123!'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///thermoflow.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# --- EMAIL CONFIGURATION (loaded from .env or environment) ---
app.config['MAIL_SERVER']          = os.environ.get('MAIL_SERVER', 'smtp.gmail.com')
app.config['MAIL_PORT']            = int(os.environ.get('MAIL_PORT', 587))
app.config['MAIL_USE_TLS']         = os.environ.get('MAIL_USE_TLS', 'True') == 'True'
app.config['MAIL_USE_SSL']         = os.environ.get('MAIL_USE_SSL', 'False') == 'True'
app.config['MAIL_USERNAME']        = os.environ.get('MAIL_USERNAME', '')
app.config['MAIL_PASSWORD']        = os.environ.get('MAIL_PASSWORD', '')
app.config['MAIL_DEFAULT_SENDER']  = os.environ.get('MAIL_DEFAULT_SENDER', 'ThermoFlow <noreply@thermoflow.com>')

serializer = URLSafeTimedSerializer(app.config['SECRET_KEY'])

db.init_app(app)
mail = Mail(app)

login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'auth'

@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))

@app.before_request
def update_user_session():
    if current_user.is_authenticated:
        now = datetime.utcnow()
        session_timeout_seconds = 3600
        active_session = UserSession.query.filter_by(user_id=current_user.id).order_by(UserSession.last_active.desc()).first()
        if not active_session or (now - active_session.last_active).total_seconds() > session_timeout_seconds:
            active_session = UserSession(user_id=current_user.id, session_start=now, last_active=now)
            db.session.add(active_session)
        else:
            active_session.last_active = now
            active_session.duration_seconds = int((now - active_session.session_start).total_seconds())
        try:
            db.session.commit()
        except:
            db.session.rollback()

# --- ROUTES ---

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/auth')
def auth():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    return render_template('auth.html')

@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    if not email or not password:
        return jsonify({'success': False, 'error': 'Veuillez remplir tous les champs.'})
    user = User.query.filter_by(email=email).first()
    if user and user.check_password(password):
        login_user(user)
        user.last_login_at = datetime.utcnow()
        db.session.commit()
        return jsonify({'success': True, 'redirect': url_for('dashboard')})
    else:
        return jsonify({'success': False, 'error': 'Email ou mot de passe incorrect.'})

@app.route('/api/register', methods=['POST'])
def api_register():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    profile_type = data.get('profile_type')
    if not email or not password or not profile_type:
        return jsonify({'success': False, 'error': 'Veuillez remplir tous les champs.'})
    if User.query.filter_by(email=email).first():
        return jsonify({'success': False, 'error': 'Cet email est déjà utilisé.'})
    new_user = User(email=email, profile_type=profile_type)
    new_user.set_password(password)
    db.session.add(new_user)
    db.session.commit()
    login_user(new_user)
    return jsonify({'success': True, 'redirect': url_for('dashboard')})

@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('index'))

@app.route('/dashboard')
@login_required
def dashboard():
    histories = History.query.filter_by(user_id=current_user.id).order_by(History.timestamp.desc()).limit(10).all()
    return render_template('dashboard.html', histories=histories)

@app.route('/profile', methods=['GET', 'POST'])
@login_required
def profile():
    if request.method == 'POST':
        current_user.first_name = request.form.get('first_name')
        current_user.last_name = request.form.get('last_name')
        current_user.organization = request.form.get('organization')
        current_user.profile_type = request.form.get('profile_type')
        db.session.commit()
        flash('Profil mis à jour avec succès.', 'success')
        return redirect(url_for('dashboard'))
    return render_template('profile.html')

# --- PASSWORD RESET ---

@app.route('/forgot_password')
def forgot_password():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    return render_template('forgot_password.html')

@app.route('/api/check_email', methods=['POST'])
def api_check_email():
    data = request.json
    email = data.get('email', '').strip()
    user = User.query.filter_by(email=email).first()
    return jsonify({'exists': user is not None})

@app.route('/api/reset_password_direct', methods=['POST'])
def api_reset_password_direct():
    data = request.json
    email = data.get('email', '').strip()
    password = data.get('password', '')
    if not email or not password:
        return jsonify({'success': False, 'error': 'Données manquantes.'})
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'success': False, 'error': 'Utilisateur introuvable.'})
    if len(password) < 6:
        return jsonify({'success': False, 'error': 'Mot de passe trop court.'})
    user.set_password(password)
    user.password_changed_at = datetime.utcnow()
    db.session.commit()
    return jsonify({'success': True})

@app.route('/api/forgot_password', methods=['POST'])
def api_forgot_password():
    data = request.json
    email = data.get('email')

    if not email:
        return jsonify({'success': False, 'error': 'Veuillez saisir une adresse email.'})

    user = User.query.filter_by(email=email).first()
    if not user:
        # Security: don't reveal if email exists
        return jsonify({'success': True, 'message': 'Si ce compte existe, un email a été envoyé.'})

    token = serializer.dumps(email, salt='password-reset-salt')
    reset_url = url_for('reset_password', token=token, _external=True)

    # --- Try to send real email ---
    mail_configured = bool(app.config.get('MAIL_USERNAME'))

    if mail_configured:
        try:
            html_body = f"""
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 32px; background: #0f172a; color: #f1f5f9; border-radius: 12px;">
                <h2 style="color: #ff6b35; margin-bottom: 8px;">🔥 ThermoFlow</h2>
                <h3 style="margin-bottom: 16px;">Réinitialisation de votre mot de passe</h3>
                <p style="color: #94a3b8;">Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le bouton ci-dessous pour continuer.</p>
                <p>
                    <a href="{reset_url}"
                       style="display: inline-block; padding: 12px 28px; background: #ff6b35; color: white;
                              text-decoration: none; border-radius: 8px; font-weight: bold; margin: 16px 0;">
                        Réinitialiser mon mot de passe
                    </a>
                </p>
                <p style="color: #64748b; font-size: 13px;">Ce lien est valable <strong>1 heure</strong>. Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
                <hr style="border-color: #1e293b; margin: 20px 0;">
                <p style="color: #475569; font-size: 12px;">ThermoFlow — Plateforme de simulation de transferts thermiques</p>
            </div>
            """
            msg = Message(
                subject="🔑 Réinitialisation de votre mot de passe ThermoFlow",
                recipients=[email],
                html=html_body
            )
            mail.send(msg)
            print(f"[EMAIL] Sent reset link to {email}")
            return jsonify({'success': True, 'message': 'Un email de réinitialisation a été envoyé à votre adresse.'})
        except Exception as e:
            print(f"[EMAIL ERROR] {e}")
            # Fall through to dev mode
            return jsonify({
                'success': True,
                'dev_link': reset_url,
                'message': f"Erreur d'envoi email ({str(e)}). Lien de réinitialisation (mode dev) :"
            })
    else:
        # Dev mode: no email configured, return link directly in UI
        print(f"\n--- RESET LINK (dev mode) ---\n{reset_url}\n----------------------------\n")
        return jsonify({
            'success': True,
            'dev_link': reset_url,
            'message': "Mode développement : aucun email configuré. Voici votre lien de réinitialisation :"
        })

@app.route('/reset_password/<token>', methods=['GET', 'POST'])
def reset_password(token):
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    try:
        email = serializer.loads(token, salt='password-reset-salt', max_age=3600)
    except:
        flash("Le lien de réinitialisation est invalide ou a expiré.", 'error')
        return redirect(url_for('forgot_password'))
    user = User.query.filter_by(email=email).first()
    if not user:
        flash("Utilisateur introuvable.", 'error')
        return redirect(url_for('index'))
    if request.method == 'POST':
        password = request.form.get('password')
        user.set_password(password)
        user.password_changed_at = datetime.utcnow()
        db.session.commit()
        flash("Votre mot de passe a été réinitialisé avec succès.", 'success')
        return redirect(url_for('auth'))
    return render_template('reset_password.html', token=token)

@app.route('/admin')
@login_required
def admin_panel():
    if not current_user.is_admin:
        flash("Accès non autorisé.", 'error')
        return redirect(url_for('dashboard'))
    users = User.query.all()
    user_stats = []
    for u in users:
        total_seconds = sum([s.duration_seconds or 0 for s in u.sessions])
        hours = total_seconds // 3600
        minutes = (total_seconds % 3600) // 60
        user_stats.append({
            'email': u.email,
            'profile_type': u.profile_type,
            'is_admin': u.is_admin,
            'time_spent': f"{hours}h {minutes}m",
            'password_changed': u.password_changed_at.strftime("%d/%m/%Y %H:%M") if u.password_changed_at else "Jamais",
            'last_login': u.last_login_at.strftime("%d/%m/%Y %H:%M") if u.last_login_at else "Jamais",
        })
    return render_template('admin.html', user_stats=user_stats)

# --- MODULES ---

@app.route('/conduction')
@login_required
def conduction():
    return render_template('conduction.html')

@app.route('/convection')
@login_required
def convection():
    return render_template('convection.html')

@app.route('/radiation')
@login_required
def radiation():
    return render_template('radiation.html')

# --- APIs ---

@app.route('/api/calculate/conduction', methods=['POST'])
@login_required
def calc_conduction():
    data = request.json
    try:
        t1 = float(data.get('t1'))
        t2 = float(data.get('t2'))
        thickness = float(data.get('e'))
        s = float(data.get('s'))
        lambda_val = float(data.get('lambda_val'))
        flux = lambda_val * s * (t1 - t2) / thickness
        result = {'flux': round(flux, 2), 'puissance': round(flux, 2), 't1': t1, 't2': t2, 'e': thickness}
        history = History(user_id=current_user.id, module_type='conduction',
                          parameters_json=json.dumps(data), result_json=json.dumps(result))
        db.session.add(history)
        db.session.commit()
        return jsonify({'success': True, 'result': result})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/calculate/convection', methods=['POST'])
@login_required
def calc_convection():
    data = request.json
    try:
        ts = float(data.get('ts'))
        tf = float(data.get('tf'))
        s = float(data.get('s'))
        h = float(data.get('h'))
        flux = h * s * (ts - tf)
        result = {'flux': round(flux, 2), 'type': 'chauffage' if flux < 0 else 'refroidissement'}
        history = History(user_id=current_user.id, module_type='convection',
                          parameters_json=json.dumps(data), result_json=json.dumps(result))
        db.session.add(history)
        db.session.commit()
        return jsonify({'success': True, 'result': result})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/calculate/radiation', methods=['POST'])
@login_required
def calc_radiation():
    data = request.json
    try:
        t = float(data.get('t'))
        tenv = float(data.get('tenv'))
        s = float(data.get('s'))
        epsilon = float(data.get('epsilon'))
        sigma = 5.67e-8
        tk = t + 273.15
        tenvk = tenv + 273.15
        flux = epsilon * sigma * s * ((tk**4) - (tenvk**4))
        result = {'puissance': round(flux, 2)}
        history = History(user_id=current_user.id, module_type='radiation',
                          parameters_json=json.dumps(data), result_json=json.dumps(result))
        db.session.add(history)
        db.session.commit()
        return jsonify({'success': True, 'result': result})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        admins = [
            {'email': 'malakraouf613@gmail.com', 'first_name': 'Malak', 'last_name': 'Raouf', 'profile_type': 'etudiant'},
            {'email': 'elabassielidrissihiba@gmail.com', 'first_name': 'Hiba', 'last_name': 'Elabassie Elidrissi', 'profile_type': 'etudiant'},
            {'email': 'elaidikhadija16@gmail.com', 'first_name': 'Khadija', 'last_name': 'El Aidi', 'profile_type': 'etudiant'},
            {'email': 'z.bakher@uhp.ac.ma', 'first_name': 'Prof', 'last_name': 'Bakher', 'profile_type': 'professeur'},
        ]
        for admin_data in admins:
            if not User.query.filter_by(email=admin_data['email']).first():
                admin = User(
                    email=admin_data['email'],
                    first_name=admin_data['first_name'],
                    last_name=admin_data['last_name'],
                    profile_type=admin_data['profile_type'],
                    is_admin=True
                )
                admin.set_password('ThermoFlow2026!')
                db.session.add(admin)
        db.session.commit()
    app.run(debug=True, port=5000)
