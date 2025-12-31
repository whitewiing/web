document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.theme-btn');
    const body = document.body;

    // Create container for effects
    const effectContainer = document.createElement('div');
    effectContainer.classList.add('effect-container');
    body.appendChild(effectContainer);

    // Load saved theme or default to spring
    const savedTheme = localStorage.getItem('selectedTheme') || 'spring';
    setTheme(savedTheme);

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-set-theme');
            setTheme(theme);
            localStorage.setItem('selectedTheme', theme);

            // Pop animation
            const container = document.querySelector('.container');
            container.style.transform = 'scale(0.98)';
            setTimeout(() => {
                container.style.transform = 'translateY(0)';
            }, 100);
        });
    });

    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        clearEffects();

        if (theme === 'spring') startRain();
        else if (theme === 'summer') startSun();
        else if (theme === 'autumn') startLeaves();
        else if (theme === 'winter') startSnow();
    }

    function clearEffects() {
        effectContainer.innerHTML = '';
    }

    function startRain() {
        // Create rain loop
        const interval = setInterval(() => {
            if (body.getAttribute('data-theme') !== 'spring') {
                clearInterval(interval);
                return;
            }
            const drop = document.createElement('div');
            drop.classList.add('raindrop');
            drop.style.left = Math.random() * 100 + 'vw';
            drop.style.animationDuration = Math.random() * 0.5 + 0.5 + 's';
            drop.style.opacity = Math.random();
            effectContainer.appendChild(drop);

            setTimeout(() => {
                drop.remove();
            }, 1000);
        }, 50);
    }

    function startSnow() {
        const interval = setInterval(() => {
            if (body.getAttribute('data-theme') !== 'winter') {
                clearInterval(interval);
                return;
            }
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            snowflake.innerHTML = '❄';
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
            snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
            snowflake.style.opacity = Math.random();
            effectContainer.appendChild(snowflake);

            setTimeout(() => {
                snowflake.remove();
            }, 5000);
        }, 100);
    }

    function startLeaves() {
        const interval = setInterval(() => {
            if (body.getAttribute('data-theme') !== 'autumn') {
                clearInterval(interval);
                return;
            }
            const leaf = document.createElement('div');
            leaf.classList.add('leaf');
            leaf.style.left = Math.random() * 100 + 'vw';
            leaf.style.backgroundColor = ['#e17055', '#fdcb6e', '#d63031', '#636e72'][Math.floor(Math.random() * 4)];
            leaf.style.animationDuration = Math.random() * 5 + 5 + 's';
            effectContainer.appendChild(leaf);

            setTimeout(() => {
                leaf.remove();
            }, 10000);
        }, 300);
    }

    function startSun() {
        const sunRay = document.createElement('div');
        sunRay.classList.add('sun-ray');
        effectContainer.appendChild(sunRay);
    }
});
