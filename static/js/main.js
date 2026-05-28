const translations = {
    fr: {
        // Navigation
        nav_home: "Accueil", nav_dashboard: "Dashboard", nav_conduction: "Conduction",
        nav_convection: "Convection", nav_radiation: "Rayonnement", nav_profile: "Profil",
        nav_login: "Connexion", nav_logout: "Déconnexion",
        footer_text: "© 2026 ThermoFlow — Simulation de Transferts Thermiques",
        footer_creators: "Créé par : ELABASSIE ELIDRISSI HIBA, RAOUF MALAK, EL AIDI KHADIJA",
        // Home
        home_title: "Simulez. Analysez. Optimisez vos transferts thermiques.",
        home_subtitle: "La plateforme interactive de référence pour étudiants, professeurs et professionnels. Calculez les flux thermiques et visualisez les résultats en temps réel.",
        start_simulation: "🚀 Commencer la simulation", discover_modules: "Découvrir les modules",
        go_dashboard: "🚀 Accéder au Dashboard",
        stat_modules: "Modules de simulation", stat_precision: "Calculs précis", stat_realtime: "Résultats en temps réel",
        features_title: "Modules de Simulation", features_subtitle: "Trois modes de transfert thermique, une seule plateforme puissante.",
        cond_title: "Conduction", cond_desc: "Simulez le transfert de chaleur à travers des matériaux solides. Comparez cuivre, verre, bois et plus encore.",
        conv_title: "Convection", conv_desc: "Analysez les échanges thermiques entre surfaces et fluides. De la brise naturelle au flux forcé.",
        rad_title: "Rayonnement", rad_desc: "Étudiez l'émission d'énergie. Maîtrisez la loi de Stefan-Boltzmann et le corps noir.",
        // Auth
        profile_title: "Mon Profil", email_label: "Email (non modifiable)",
        first_name_label: "Prénom", last_name_label: "Nom",
        organization_label: "Université / Entreprise", profile_type_label: "Type de Profil",
        profile_student: "🎓 Étudiant", profile_teacher: "👨‍🏫 Professeur", profile_professional: "🏭 Professionnel",
        save_profile: "Enregistrer les modifications",
        login_title: "Connexion", register_title: "Inscription",
        password_label: "Mot de passe", login_btn: "Se connecter",
        forgot_password: "Mot de passe oublié ?", register_btn: "Créer un compte",
        // Dashboard
        welcome_prefix: "Bienvenue,", profile_prefix: "Profil :",
        modules_title: "Modules de Simulation", history_title: "Historique des Calculs",
        date_col: "Date", module_col: "Module", result_col: "Résultat Clé",
        no_history: "Aucun historique. Commencez une simulation !",
        dash_cond_desc: "Flux à travers solides", dash_conv_desc: "Échanges fluides/surfaces", dash_rad_desc: "Émission thermique",
        // Forgot password
        forgot_title: "Mot de passe oublié",
        forgot_subtitle: "Indiquez l'adresse email liée à votre compte. Vous recevrez un lien sécurisé pour réinitialiser votre mot de passe.",
        forgot_btn: "Envoyer le lien", forgot_note: "Un email de réinitialisation sécurisé sera envoyé si l'adresse est associée à un compte. Le lien reste valide 1 heure.",
        back_to_login: "Retour à la connexion", email_label_forgot: "Email",
        dev_link_label: "Lien de réinitialisation (mode développement) :",
        // Conduction module
        cond_module_title: "Module de Conduction", cond_module_desc: "Calculez le flux thermique traversant un matériau solide.",
        cond_params: "Paramètres", cond_results: "Résultats",
        cond_material_label: "Matériau", cond_calc_btn: "⚡ Calculer",
        cond_t1_label: "Temp. Chaude T₁ (°C)", cond_t2_label: "Temp. Froide T₂ (°C)",
        cond_e_label: "Épaisseur e (m)", cond_s_label: "Surface S (m²)",
        cond_flux_label: "Flux Thermique (Φ)", cond_preview: "Aperçu du transfert",
        mat_group_metals: "Métaux", mat_group_construction: "Matériaux de construction",
        mat_group_isolants: "Isolants", mat_group_bois: "Bois & Organiques",
        mat_group_verre: "Verres & Céramiques", mat_group_polymeres: "Polymères", mat_group_autres: "Autres",
        // Convection module
        conv_module_title: "Module de Convection", conv_module_desc: "Calculez les échanges thermiques entre une surface et un fluide.",
        conv_params: "Paramètres", conv_results: "Résultats",
        conv_fluid_label: "Type de fluide et écoulement", conv_calc_btn: "⚡ Calculer",
        conv_ts_label: "Temp. Surface Ts (°C)", conv_tf_label: "Temp. Fluide Tf (°C)",
        conv_s_label: "Surface d'échange S (m²)",
        conv_flux_label: "Flux Thermique (Φ)", conv_behavior_label: "Comportement",
        conv_fluid_anim: "Flux de Fluide", conv_wall_label: "MUR",
        fluid_group_air_nat: "Air - Convection naturelle", fluid_group_air_force: "Air - Convection forcée",
        fluid_group_eau: "Eau", fluid_group_huiles: "Huiles",
        fluid_group_gaz: "Gaz industriels", fluid_group_speciaux: "Fluides spéciaux",
        // Radiation module
        rad_module_title: "Module de Rayonnement", rad_module_desc: "Calculez la puissance rayonnée par un corps dans son environnement.",
        rad_params: "Paramètres", rad_results: "Résultats",
        rad_surface_label: "Type de Surface (Émissivité ε)", rad_calc_btn: "⚡ Calculer",
        rad_t_label: "Temp. du Corps T (°C)", rad_tenv_label: "Temp. Ambiante Tenv (°C)",
        rad_s_label: "Surface S (m²)", rad_power_label: "Puissance Rayonnée (P)",
        rad_ir_title: "Caméra Infrarouge", rad_ir_legend: "Bleu = Froid · Rouge = Chaud · Blanc = Très chaud",
        rad_group_noir: "Corps noir / Références", rad_group_peintures: "Peintures & Revêtements",
        rad_group_metox: "Métaux oxydés", rad_group_metpol: "Métaux polis",
        rad_group_construction: "Matériaux de construction", rad_group_nat: "Naturels & Organiques",
        rad_group_verre: "Verres & Polymères",
        // Simulations interpretation
        interp_title: "🔬 Interprétation et Analyse",
        level_high: "Élevé", level_medium: "Moyen", level_low: "Faible",
        // Conduction chart
        chart_hot: "Surface Chaude (0)", chart_mid: "Milieu (e/2)", chart_cold: "Surface Froide (e)",
        chart_temp_profile: "Profil de Température (°C)",
        // Convection chart
        chart_flux_evolution: "Évolution du Flux (W)", chart_flux_label_conv: "Flux Thermique",
        // Radiation chart
        chart_stefan: "Émission Stefan-Boltzmann (T en K)",
    },
    en: {
        // Navigation
        nav_home: "Home", nav_dashboard: "Dashboard", nav_conduction: "Conduction",
        nav_convection: "Convection", nav_radiation: "Radiation", nav_profile: "Profile",
        nav_login: "Login", nav_logout: "Logout",
        footer_text: "© 2026 ThermoFlow — Thermal Transfer Simulation",
        footer_creators: "Created by: ELABASSIE ELIDRISSI HIBA, RAOUF MALAK, EL AIDI KHADIJA",
        // Home
        home_title: "Simulate. Analyze. Optimize your thermal transfers.",
        home_subtitle: "The ultimate interactive platform for students, teachers, and professionals. Calculate heat fluxes and visualize results in real-time.",
        start_simulation: "🚀 Start Simulation", discover_modules: "Discover Modules",
        go_dashboard: "🚀 Go to Dashboard",
        stat_modules: "Simulation modules", stat_precision: "Precise calculations", stat_realtime: "Real-time results",
        features_title: "Simulation Modules", features_subtitle: "Three thermal transfer modes, one powerful platform.",
        cond_title: "Conduction", cond_desc: "Simulate heat transfer through solid materials. Compare copper, glass, wood, and more.",
        conv_title: "Convection", conv_desc: "Analyze thermal exchanges between surfaces and fluids. From natural breeze to forced flow.",
        rad_title: "Radiation", rad_desc: "Study energy emission. Master the Stefan-Boltzmann law and black body theory.",
        // Auth
        profile_title: "My Profile", email_label: "Email (read-only)",
        first_name_label: "First Name", last_name_label: "Last Name",
        organization_label: "University / Company", profile_type_label: "Profile Type",
        profile_student: "🎓 Student", profile_teacher: "👨‍🏫 Teacher", profile_professional: "🏭 Professional",
        save_profile: "Save Changes",
        login_title: "Login", register_title: "Register",
        password_label: "Password", login_btn: "Log In",
        forgot_password: "Forgot Password?", register_btn: "Create Account",
        // Dashboard
        welcome_prefix: "Welcome,", profile_prefix: "Profile:",
        modules_title: "Simulation Modules", history_title: "Calculation History",
        date_col: "Date", module_col: "Module", result_col: "Key Result",
        no_history: "No history yet. Start a simulation!",
        dash_cond_desc: "Heat flux through solids", dash_conv_desc: "Fluid/surface exchanges", dash_rad_desc: "Thermal emission",
        // Forgot password
        forgot_title: "Forgot Password",
        forgot_subtitle: "Enter the email address linked to your account. You will receive a secure link to reset your password.",
        forgot_btn: "Send Reset Link", forgot_note: "A secure reset email will be sent if the address is associated with an account. The link is valid for 1 hour.",
        back_to_login: "Back to Login", email_label_forgot: "Email",
        dev_link_label: "Reset link (development mode):",
        // Conduction module
        cond_module_title: "Conduction Module", cond_module_desc: "Calculate the heat flux through a solid material.",
        cond_params: "Parameters", cond_results: "Results",
        cond_material_label: "Material", cond_calc_btn: "⚡ Calculate",
        cond_t1_label: "Hot Temp. T₁ (°C)", cond_t2_label: "Cold Temp. T₂ (°C)",
        cond_e_label: "Thickness e (m)", cond_s_label: "Surface Area S (m²)",
        cond_flux_label: "Thermal Flux (Φ)", cond_preview: "Transfer Preview",
        mat_group_metals: "Metals", mat_group_construction: "Construction Materials",
        mat_group_isolants: "Insulation", mat_group_bois: "Wood & Organics",
        mat_group_verre: "Glass & Ceramics", mat_group_polymeres: "Polymers", mat_group_autres: "Other",
        // Convection module
        conv_module_title: "Convection Module", conv_module_desc: "Calculate thermal exchanges between a surface and a fluid.",
        conv_params: "Parameters", conv_results: "Results",
        conv_fluid_label: "Fluid type and flow", conv_calc_btn: "⚡ Calculate",
        conv_ts_label: "Surface Temp. Ts (°C)", conv_tf_label: "Fluid Temp. Tf (°C)",
        conv_s_label: "Heat Transfer Area S (m²)",
        conv_flux_label: "Thermal Flux (Φ)", conv_behavior_label: "Behavior",
        conv_fluid_anim: "Fluid Flow", conv_wall_label: "WALL",
        fluid_group_air_nat: "Air - Natural convection", fluid_group_air_force: "Air - Forced convection",
        fluid_group_eau: "Water", fluid_group_huiles: "Oils",
        fluid_group_gaz: "Industrial gases", fluid_group_speciaux: "Special fluids",
        // Radiation module
        rad_module_title: "Radiation Module", rad_module_desc: "Calculate the radiated power of a body in its environment.",
        rad_params: "Parameters", rad_results: "Results",
        rad_surface_label: "Surface Type (Emissivity ε)", rad_calc_btn: "⚡ Calculate",
        rad_t_label: "Body Temp. T (°C)", rad_tenv_label: "Ambient Temp. Tenv (°C)",
        rad_s_label: "Surface Area S (m²)", rad_power_label: "Radiated Power (P)",
        rad_ir_title: "Infrared Camera", rad_ir_legend: "Blue = Cold · Red = Hot · White = Very Hot",
        rad_group_noir: "Black body / References", rad_group_peintures: "Paints & Coatings",
        rad_group_metox: "Oxidized metals", rad_group_metpol: "Polished metals",
        rad_group_construction: "Construction materials", rad_group_nat: "Natural & Organic",
        rad_group_verre: "Glass & Polymers",
        // Simulations interpretation
        interp_title: "🔬 Interpretation & Analysis",
        level_high: "High", level_medium: "Medium", level_low: "Low",
        // Charts
        chart_hot: "Hot Surface (0)", chart_mid: "Middle (e/2)", chart_cold: "Cold Surface (e)",
        chart_temp_profile: "Temperature Profile (°C)",
        chart_flux_evolution: "Flux Evolution (W)", chart_flux_label_conv: "Thermal Flux",
        chart_stefan: "Stefan-Boltzmann Emission (T in K)",
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            html.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateThemeIcon(next);
            if (typeof window.updateChartThemes === 'function') window.updateChartThemes(next);
        });
    }

    function updateThemeIcon(t) {
        if (themeToggle) themeToggle.textContent = t === 'light' ? '🌙' : '☀️';
    }

    // --- Language ---
    const langToggle = document.getElementById('langToggle');
    let currentLang = localStorage.getItem('lang') || 'fr';

    function t(key) {
        return (translations[currentLang] && translations[currentLang][key]) || (translations['fr'][key]) || key;
    }

    // Expose globally for simulations.js
    window.getTranslation = t;
    window.getCurrentLang = () => currentLang;

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        html.lang = lang;
        if (langToggle) langToggle.textContent = lang === 'fr' ? 'EN' : 'FR';

        // Translate all data-i18n elements
        document.querySelectorAll('[data-i18n]:not(optgroup)').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = translations[lang] && translations[lang][key];
            if (val) el.textContent = val;
        });

        // Translate data-i18n-placeholder
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            const val = translations[lang] && translations[lang][key];
            if (val) el.placeholder = val;
        });

        // Translate <optgroup> labels
        document.querySelectorAll('optgroup[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = translations[lang] && translations[lang][key];
            if (val) el.label = val;
        });
    }

    setLanguage(currentLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            setLanguage(currentLang === 'fr' ? 'en' : 'fr');
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .stat-card, .module-card').forEach(el => {
        observer.observe(el);
    });

    // --- AUTH ---
    function showAlert(elementId, message, type) {
        const el = document.getElementById(elementId);
        if (!el) return;
        el.textContent = message;
        el.className = `alert alert-${type}`;
        el.style.display = 'block';
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = currentLang === 'en' ? "Logging in..." : "Connexion...";
            const data = {
                email: document.getElementById('login-email').value,
                password: document.getElementById('login-password').value
            };
            try {
                const res = await fetch('/api/login', {
                    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
                });
                const responseData = await res.json();
                if (responseData.success) {
                    showAlert('login-alert', currentLang === 'en' ? "Login successful! Redirecting..." : "Connexion réussie ! Redirection...", "success");
                    setTimeout(() => window.location.href = responseData.redirect, 1000);
                } else {
                    showAlert('login-alert', responseData.error, "error");
                    btn.disabled = false;
                    btn.textContent = t('login_btn');
                }
            } catch (e) {
                showAlert('login-alert', currentLang === 'en' ? "Server error." : "Erreur de connexion au serveur.", "error");
                btn.disabled = false;
                btn.textContent = t('login_btn');
            }
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = registerForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = currentLang === 'en' ? "Creating..." : "Création...";
            const data = {
                email: document.getElementById('reg-email').value,
                password: document.getElementById('reg-password').value,
                profile_type: document.getElementById('profile_type').value
            };
            try {
                const res = await fetch('/api/register', {
                    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
                });
                const responseData = await res.json();
                if (responseData.success) {
                    showAlert('register-alert', currentLang === 'en' ? "Account created! Redirecting..." : "Compte créé avec succès ! Redirection...", "success");
                    setTimeout(() => window.location.href = responseData.redirect, 1000);
                } else {
                    showAlert('register-alert', responseData.error, "error");
                    btn.disabled = false;
                    btn.textContent = t('register_btn');
                }
            } catch (e) {
                showAlert('register-alert', currentLang === 'en' ? "Server error." : "Erreur de connexion au serveur.", "error");
                btn.disabled = false;
                btn.textContent = t('register_btn');
            }
        });
    }

    // --- FORGOT PASSWORD ---
    const forgotForm = document.getElementById('forgot-form');
    if (forgotForm) {
        forgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = forgotForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = currentLang === 'en' ? "Sending..." : "Envoi en cours...";

            const data = { email: document.getElementById('email').value };

            try {
                const res = await fetch('/api/forgot_password', {
                    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
                });
                const responseData = await res.json();

                if (responseData.success) {
                    // Check if dev link returned
                    if (responseData.dev_link) {
                        const devBox = document.getElementById('dev-link-box');
                        const devLink = document.getElementById('dev-reset-link');
                        if (devBox && devLink) {
                            devLink.href = responseData.dev_link;
                            devLink.textContent = responseData.dev_link;
                            devBox.style.display = 'block';
                        }
                        showAlert('forgot-alert',
                            currentLang === 'en'
                                ? "Dev mode: no email configured. Use the link below."
                                : "Mode développement : utilisez le lien ci-dessous.",
                            "success");
                    } else {
                        const el = document.getElementById('forgot-alert');
                        el.className = 'alert alert-success';
                        el.style.display = 'block';
                        el.innerHTML = currentLang === 'en'
                            ? `<strong>Request received:</strong> A reset email has been sent to the provided address. Follow the instructions in the email to change your password.`
                            : `<strong>Demande reçue :</strong> un email de réinitialisation a été envoyé à l'adresse indiquée. Suivez les instructions dans l'email pour modifier votre mot de passe.`;
                    }
                    btn.textContent = currentLang === 'en' ? "Link Sent ✓" : "Lien envoyé ✓";
                    btn.disabled = true;
                } else {
                    showAlert('forgot-alert', responseData.error, "error");
                    btn.disabled = false;
                    btn.textContent = t('forgot_btn');
                }
            } catch (e) {
                showAlert('forgot-alert', currentLang === 'en' ? "Server error." : "Erreur de connexion au serveur.", "error");
                btn.disabled = false;
                btn.textContent = t('forgot_btn');
            }
        });
    }
});
