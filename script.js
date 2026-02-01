document.addEventListener('DOMContentLoaded', () => {
    const body = document.getElementById('body');
    const modal = document.getElementById('custom-modal');
    const canvas = document.getElementById('lightning-canvas');
    const ctx = canvas.getContext('2d');
    let userChoice = "";

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Saat
    setInterval(() => {
        document.getElementById('clock').innerText = new Date().toLocaleTimeString();
    }, 1000);

    // 1. Adım: Kalbe Basınca Geçiş
    document.getElementById('start-btn').onclick = () => {
        document.getElementById('step-1').classList.add('hidden');
        document.getElementById('step-2').classList.remove('hidden');
    };

    // 2. Adım: Onay Penceresini Açma
    document.getElementById('yes-trigger').onclick = () => {
        userChoice = "EVET";
        document.getElementById('modal-text').innerText = "Emin misin Ayaz? ❤️";
        modal.classList.remove('modal-hidden');
    };

    document.getElementById('no-trigger').onclick = () => {
        userChoice = "HAYIR";
        document.getElementById('modal-text').innerText = "Bir daha düşünmek ister misin? ⚡";
        modal.classList.remove('modal-hidden');
    };

    // Modal Butonları
    document.getElementById('modal-cancel').onclick = () => modal.classList.add('modal-hidden');
    document.getElementById('modal-confirm').onclick = () => {
        modal.classList.add('modal-hidden');
        executeFinalStep(userChoice);
    };

    function executeFinalStep(answer) {
        document.getElementById('form-answer').value = answer;
        const form = document.getElementById('log-form');
        fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });

        document.getElementById('step-2').classList.add('hidden');
        const s3 = document.getElementById('step-3');
        s3.classList.remove('hidden');

        if (answer === 'EVET') {
            body.classList.add('bg-yes');
            document.getElementById('final-title').innerText = "DÜNYAM DEĞİŞTİ! ❤️";
            document.getElementById('final-response').innerText = "Seni çok seviyorum Ayaz, iyi ki varsın, Müsait bir zamanda görüşelim<3";
            startRain(['🐰', '🧸', '❄️', '❤️', '🌸', '🍰', '🕯', '🌷', '🎀', '💎','<3','AYAZ','😻','I LOVE YOU']);
        } else {
            body.classList.add('bg-no');
            document.getElementById('final-title').innerText = "CANIN SAĞ OLSUN... ⚡";
            document.getElementById('final-response').innerText = "Dürüstlüğün için teşekkürler Ayaz. Arkadaş kalalım.";
            startLightning();
            startMonsters();
        }
    }

    function startRain(items) {
        setInterval(() => {
            const el = document.createElement('div');
            el.className = 'floating';
            el.innerHTML = items[Math.floor(Math.random() * items.length)];
            el.style.left = Math.random() * 95 + 'vw';
            document.getElementById('effect-layer').appendChild(el);
            setTimeout(() => el.remove(), 4000);
        }, 150);
    }

    function startMonsters() {
        const monsters = ['👹', '💀', '🦇','👹', '🥀', '🕯', '👹','🪦', '🧟','🧟','🧟', '🔪', '🩸'];
        setInterval(() => {
            const m = document.createElement('div');
            m.className = 'monster';
            m.innerHTML = monsters[Math.floor(Math.random() * monsters.length)];
            m.style.left = Math.random() * 90 + 'vw';
            m.style.top = Math.random() * 90 + 'vh';
            document.getElementById('monster-layer').appendChild(m);
            setTimeout(() => m.remove(), 2500);
        }, 700);
    }

    function startLightning() {
        setInterval(() => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (Math.random() > 0.8) {
                ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(Math.random() * canvas.width, 0);
                ctx.lineTo(Math.random() * canvas.width, canvas.height); ctx.stroke();
                setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 80);
            }
        }, 150);
    }
});