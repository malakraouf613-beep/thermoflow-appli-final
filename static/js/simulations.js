document.addEventListener('DOMContentLoaded', () => {

    // Helper: get translation (falls back to French if main.js not loaded yet)
    function t(key) {
        if (typeof window.getTranslation === 'function') return window.getTranslation(key);
        return key;
    }
    function lang() {
        if (typeof window.getCurrentLang === 'function') return window.getCurrentLang();
        return 'fr';
    }

    // --- Chart Theme Sync ---
    window.updateChartThemes = function(theme) {
        const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
        const gridColor = theme === 'dark' ? 'rgba(148,163,184,0.15)' : 'rgba(0,0,0,0.08)';
        Chart.defaults.color = textColor;
        Chart.defaults.scale.grid.color = gridColor;
        for (let id in Chart.instances) { Chart.instances[id].update(); }
    };
    const currentTheme = document.documentElement.getAttribute('data-theme');
    window.updateChartThemes(currentTheme);

    // --- MATERIALS DATABASE ---
    const materials = {
        cuivre: 390, aluminium: 237, or: 317, argent: 429, fer: 80,
        acier: 15, bronze: 110, laiton: 109, zinc: 116, plomb: 35,
        tungstene: 173, titane: 22,
        beton: 1.7, brique: 0.72, platre: 0.48, marbre: 2.8, granit: 2.9, terre_cuite: 1.15,
        laine_verre: 0.04, polystyrene: 0.036, polyurethane: 0.025,
        liege: 0.045, laine_roche: 0.038, fibre_bois: 0.042, aerogel: 0.015,
        bois_chene: 0.17, bois_pin: 0.15, bois_sapin: 0.12, contreplaque: 0.13,
        verre: 1.0, verre_borosilicate: 1.14, ceramique: 1.5, porcelaine: 1.03,
        plastique: 0.16, nylon: 0.25, teflon: 0.25, caoutchouc: 0.16, silicone: 0.2,
        eau_glace: 2.22, neige: 0.5, sol_sec: 0.5, diamant: 2300
    };

    // --- FLUIDS DATABASE ---
    const fluids = {
        air_calme: 5, air_nat_vert: 8, air_nat_horiz: 12,
        air_ventile: 25, air_fort: 50, air_turbulent: 100, air_jet: 150,
        eau_calme: 200, eau_lente: 500, eau: 1000, eau_rapide: 3000, eau_ebullition: 5000,
        huile_calme: 50, huile_forcee: 300, huile_thermique: 500,
        vapeur_eau: 5000, azote: 30, helium: 50, co2: 20,
        glycol: 350, mercure: 1200, sodium_liq: 10000, refrigerant: 2000
    };

    // --- CONDUCTION ---
    const conductionForm = document.getElementById('conduction-form');
    let conductionChart = null;

    if (conductionForm) {
        conductionForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const material = document.getElementById('material').value;
            const lambda_val = materials[material] || 1.0;
            const data = {
                t1: document.getElementById('t1').value,
                t2: document.getElementById('t2').value,
                e: document.getElementById('e').value,
                s: document.getElementById('s').value,
                lambda_val: lambda_val
            };
            try {
                const res = await fetch('/api/calculate/conduction', {
                    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
                });
                const responseData = await res.json();
                if (responseData.success) {
                    displayConductionResults(responseData.result, data);
                } else {
                    alert((lang() === 'en' ? "Error: " : "Erreur: ") + responseData.error);
                }
            } catch (error) {
                console.error("Error calculating conduction", error);
            }
        });
    }

    function displayConductionResults(result, inputs) {
        const resultsDiv = document.getElementById('results-area');
        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('res-flux').textContent = result.flux + ' W';

        const ctx = document.getElementById('conductionChart').getContext('2d');
        if (conductionChart) conductionChart.destroy();

        conductionChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [t('chart_hot'), t('chart_mid'), t('chart_cold')],
                datasets: [{
                    label: t('chart_temp_profile'),
                    data: [result.t1, (result.t1 + result.t2)/2, result.t2],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.15)',
                    fill: true, tension: 0.1, pointRadius: 6,
                    pointBackgroundColor: '#ef4444'
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: true } },
                scales: { y: { title: { display: true, text: '°C' } } }
            }
        });

        const animBox = document.getElementById('transfer-animation');
        animBox.innerHTML = '';
        const numParticles = Math.min(Math.max(Math.round(Math.abs(result.flux) / 500), 3), 15);
        const style = document.createElement('style');
        style.textContent = '@keyframes particleFlow { 0%{left:0;opacity:0} 10%{opacity:0.8} 90%{opacity:0.8} 100%{left:95%;opacity:0} }';
        animBox.appendChild(style);
        for (let i = 0; i < numParticles; i++) {
            const p = document.createElement('div');
            p.style.cssText = `position:absolute; width:10px; height:10px; border-radius:50%; background:var(--red); top:${10 + Math.random()*80}%; left:0; animation: particleFlow ${1+Math.random()*2}s ${Math.random()*2}s infinite linear;`;
            animBox.appendChild(p);
        }

        generateConductionInterpretation(result, inputs);
    }

    // --- CONVECTION ---
    const convectionForm = document.getElementById('convection-form');
    let convectionChart = null;

    if (convectionForm) {
        convectionForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const casVal = document.getElementById('cas').value;
            const h = fluids[casVal] || 10;
            const data = {
                ts: document.getElementById('ts').value,
                tf: document.getElementById('tf').value,
                s: document.getElementById('s').value,
                h: h
            };
            try {
                const res = await fetch('/api/calculate/convection', {
                    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
                });
                const responseData = await res.json();
                if (responseData.success) {
                    displayConvectionResults(responseData.result, data);
                } else {
                    alert((lang() === 'en' ? "Error: " : "Erreur: ") + responseData.error);
                }
            } catch (error) {
                console.error("Error calculating convection", error);
            }
        });
    }

    function displayConvectionResults(result, inputs) {
        const resultsDiv = document.getElementById('results-area');
        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('res-flux').textContent = result.flux + ' W';

        // Translate behavior label
        const behaviorEl = document.getElementById('res-type');
        if (behaviorEl) {
            if (lang() === 'en') {
                behaviorEl.textContent = result.type === 'chauffage' ? 'HEATING' : 'COOLING';
            } else {
                behaviorEl.textContent = result.type.toUpperCase();
            }
        }

        const ctx = document.getElementById('convectionChart').getContext('2d');
        if (convectionChart) convectionChart.destroy();

        const hVal = parseFloat(inputs.h);
        const tsVal = parseFloat(inputs.ts);
        const tfVal = parseFloat(inputs.tf);
        const sVal = parseFloat(inputs.s);
        const hValues = [hVal*0.25, hVal*0.5, hVal, hVal*1.5, hVal*2];
        const fluxValues = hValues.map(hv => Math.round(hv * sVal * (tsVal - tfVal)));

        convectionChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: hValues.map(v => 'h=' + v),
                datasets: [{
                    label: t('chart_flux_label_conv') + ' (W)',
                    data: fluxValues,
                    backgroundColor: fluxValues.map(v => v > 0 ? 'rgba(251,146,60,0.7)' : 'rgba(96,165,250,0.7)'),
                    borderColor: fluxValues.map(v => v > 0 ? '#fb923c' : '#60a5fa'),
                    borderWidth: 2
                }]
            },
            options: { responsive: true, plugins: { legend: { display: true } } }
        });

        generateConvectionInterpretation(result, inputs);
    }

    // --- RADIATION ---
    const radiationForm = document.getElementById('radiation-form');
    let radiationChart = null;

    if (radiationForm) {
        radiationForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                t: document.getElementById('t').value,
                tenv: document.getElementById('tenv').value,
                s: document.getElementById('s').value,
                epsilon: document.getElementById('epsilon').value
            };
            try {
                const res = await fetch('/api/calculate/radiation', {
                    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
                });
                const responseData = await res.json();
                if (responseData.success) {
                    displayRadiationResults(responseData.result, data);
                } else {
                    alert((lang() === 'en' ? "Error: " : "Erreur: ") + responseData.error);
                }
            } catch (error) {
                console.error("Error calculating radiation", error);
            }
        });
    }

    function displayRadiationResults(result, inputs) {
        const tempCelsius = inputs.t;
        const resultsDiv = document.getElementById('results-area');
        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('res-puissance').textContent = result.puissance + ' W';

        const vis = document.getElementById('ir-visualization');
        let color = '#3b82f6';
        if (tempCelsius > 100) color = '#ef4444';
        if (tempCelsius > 500) color = '#f59e0b';
        if (tempCelsius > 1000) color = '#ffffff';
        vis.style.backgroundColor = color;
        vis.style.boxShadow = `0 0 60px ${color}, 0 0 120px ${color}`;

        // Radiation chart: Stefan-Boltzmann curve
        const ctx = document.getElementById('radiationChart').getContext('2d');
        if (radiationChart) radiationChart.destroy();

        const sigma = 5.67e-8;
        const eps = parseFloat(inputs.epsilon);
        const s = parseFloat(inputs.s);
        const tenvK = parseFloat(inputs.tenv) + 273.15;
        const tempPoints = [];
        const powerPoints = [];
        for (let tc = 0; tc <= Math.max(parseFloat(inputs.t) * 1.5, 300); tc += Math.max(parseFloat(inputs.t) / 10, 30)) {
            tempPoints.push(Math.round(tc + 273.15));
            powerPoints.push(Math.round(eps * sigma * s * (Math.pow(tc + 273.15, 4) - Math.pow(tenvK, 4))));
        }

        radiationChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: tempPoints,
                datasets: [{
                    label: t('chart_stefan'),
                    data: powerPoints,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245,158,11,0.15)',
                    fill: true, tension: 0.4, pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: true } },
                scales: {
                    x: { title: { display: true, text: 'T (K)' } },
                    y: { title: { display: true, text: 'P (W)' } }
                }
            }
        });

        generateRadiationInterpretation(result, inputs);
    }

    // --- INTERPRETATION ENGINE ---
    function renderInterpretation(containerId, levelKey, text) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let badgeClass = 'badge-medium';
        if (levelKey === 'level_high') badgeClass = 'badge-high';
        if (levelKey === 'level_low') badgeClass = 'badge-low';

        container.innerHTML = `
            <div class="interpretation-box animate-fade-in delay-2">
                <div class="interpretation-header">
                    <h4>${t('interp_title')}</h4>
                    <span class="badge ${badgeClass}">${t(levelKey)}</span>
                </div>
                <p class="interpretation-text">${text}</p>
            </div>
        `;
    }

    function generateConductionInterpretation(result, inputs) {
        const flux = Math.abs(result.flux);
        const deltaT = Math.abs(inputs.t1 - inputs.t2);
        const cond = inputs.lambda_val;

        let levelKey = 'level_medium';
        if (flux < 100) levelKey = 'level_low';
        if (flux > 2000) levelKey = 'level_high';

        let interp;
        if (lang() === 'en') {
            interp = "According to Fourier's law, heat propagates proportionally to the temperature gradient and the material's thermal conductivity. ";
            if (flux > 1000) interp += "<strong>The thermal flux is very high.</strong> ";
            if (deltaT > 50) interp += `A large temperature difference (${deltaT}°C) accelerates thermal transfer. `;
            if (cond < 1) interp += "The low conductivity of this material (insulator) considerably reduces the efficiency of heat transfer. ";
            else if (cond > 50) interp += "The high conductivity of this material (conductor) promotes rapid heat exchange. ";
            if (inputs.e < 0.05) interp += "Furthermore, the very small thickness facilitates the flux passage.";
        } else {
            interp = "Selon la loi de Fourier, la chaleur se propage proportionnellement au gradient de température et à la conductivité du matériau. ";
            if (flux > 1000) interp += "<strong>Le flux thermique est très élevé.</strong> ";
            if (deltaT > 50) interp += `Une grande différence de température (${deltaT}°C) accélère le transfert thermique. `;
            if (cond < 1) interp += "La faible conductivité du matériau (isolant) réduit considérablement l'efficacité du transfert de chaleur. ";
            else if (cond > 50) interp += "La forte conductivité de ce matériau (conducteur) favorise un échange thermique rapide. ";
            if (inputs.e < 0.05) interp += "De plus, la très faible épaisseur favorise le passage du flux.";
        }

        renderInterpretation('conduction-interpretation', levelKey, interp);
    }

    function generateConvectionInterpretation(result, inputs) {
        const flux = Math.abs(result.flux);
        const deltaT = Math.abs(inputs.ts - inputs.tf);
        const h = inputs.h;

        let levelKey = 'level_medium';
        if (flux < 500) levelKey = 'level_low';
        if (flux > 5000) levelKey = 'level_high';

        let interp;
        if (lang() === 'en') {
            interp = "Newton's law of cooling describes the heat exchange between the surface and the fluid. ";
            if (h > 100) interp += "<strong>The convection process is very efficient thanks to a high transfer coefficient.</strong> ";
            else interp += "Cooling is limited due to low fluid movement (natural convection). ";
            if (result.type === 'chauffage') interp += "The fluid heats the surface because it is hotter. ";
            else interp += "The surface is cooled by the surrounding fluid. ";
            if (deltaT > 100) interp += "The large temperature difference generates high thermal transfer intensity.";
        } else {
            interp = "La loi de refroidissement de Newton décrit l'échange thermique entre la surface et le fluide. ";
            if (h > 100) interp += "<strong>Le processus de convection est très efficace grâce à un coefficient de transfert élevé.</strong> ";
            else interp += "Le refroidissement est limité à cause d'un faible mouvement du fluide (convection naturelle). ";
            if (result.type === 'chauffage') interp += "Le fluide réchauffe la surface car il est plus chaud qu'elle. ";
            else interp += "La surface est refroidie par le fluide environnant. ";
            if (deltaT > 100) interp += "L'écart de température important génère une forte intensité de transfert thermique.";
        }

        renderInterpretation('convection-interpretation', levelKey, interp);
    }

    function generateRadiationInterpretation(result, inputs) {
        const puissance = result.puissance;
        const tempK = parseFloat(inputs.t) + 273.15;
        const eps = inputs.epsilon;

        let levelKey = 'level_medium';
        if (puissance < 100) levelKey = 'level_low';
        if (puissance > 2000) levelKey = 'level_high';

        let interp;
        if (lang() === 'en') {
            interp = "The Stefan-Boltzmann law models the radiative thermal emission of a body as a function of the fourth power of its absolute temperature. ";
            if (tempK > 500) interp += "<strong>Radiation becomes dominant at high temperatures.</strong> ";
            if (eps > 0.8) interp += `High emissivity (${eps}) significantly increases radiative transfer, with the surface behaving almost like a black body. `;
            else interp += "Low emissivity considerably limits the radiated power (thermal mirror effect). ";
        } else {
            interp = "La loi de Stefan-Boltzmann modélise l'émission thermique radiative d'un corps en fonction de la puissance quatrième de sa température absolue. ";
            if (tempK > 500) interp += "<strong>Le rayonnement devient dominant à haute température.</strong> ";
            if (eps > 0.8) interp += `Une forte émissivité (${eps}) augmente significativement le transfert radiatif, la surface se comportant presque comme un corps noir. `;
            else interp += "La faible émissivité limite considérablement la puissance rayonnée (effet miroir thermique). ";
        }

        renderInterpretation('radiation-interpretation', levelKey, interp);
    }
});
