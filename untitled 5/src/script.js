/* =========================
   NAVIGAZIONE SCHERMATE
========================= */

function switchScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}


/* =========================
   BOTTONE "NO" CHE SCAPPA
========================= */

function moveNoButton(btn) {
    const margin = 20;
    const maxX = window.innerWidth - btn.offsetWidth - margin;
    const maxY = window.innerHeight - btn.offsetHeight - margin;
    const newX = Math.max(margin, Math.random() * maxX);
    const newY = Math.max(margin, Math.random() * maxY);

    btn.style.position = 'fixed';
    btn.style.left = newX + 'px';
    btn.style.top = newY + 'px';
}

document.querySelectorAll('.no').forEach(btn => {
    btn.addEventListener('mouseenter', () => moveNoButton(btn));
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton(btn);
    });
    btn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton(btn);
    }, { passive: false });
});


/* =========================
   CUORI CHE CADONO
========================= */

const heartsContainer = document.getElementById('hearts');
const heartSymbols = ['♥', '💗', '💕'];

function createFallingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('falling-heart');
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 14 + 14) + 'px';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}

setInterval(createFallingHeart, 350);


/* =========================
   HELLO KITTY PIXEL DI SFONDO
========================= */

const kittyMap = [
    "000011111111000000",
    "000111111111100000",
    "001111111111110000",
    "011112222221111000",
    "011122222222111000",
    "111122222222111100",
    "111122222222111100",
    "111122222222111100",
    "111122122122111100",
    "111022233220111100",
    "011122222222111000",
    "001122222222110000",
    "000111111111100000",
    "000001100110000000",
    "000001100110000000",
    "000000000000000000"
];

const kittyColors = {
    "1": "#8a5a2b",
    "2": "#ffffff",
    "3": "#ffe066"
};

const bowMap = [
    "00111000",
    "01331100",
    "13333310",
    "13333310",
    "01331100",
    "00111000"
];

const bowColors = {
    "1": "#8a5a2b",
    "3": "#ff8fc7"
};

const cheekCoords = [[4, 10], [13, 10]];
const cheekColor = "#ffc2d1";

function buildKitty(container) {
    container.innerHTML = "";

    for (let row = 0; row < kittyMap.length; row++) {
        for (let col = 0; col < kittyMap[row].length; col++) {
            const val = kittyMap[row][col];
            if (val !== "0") {
                const px = document.createElement('div');
                px.style.left = (col * 16) + 'px';
                px.style.top = (row * 16) + 'px';
                px.style.background = kittyColors[val];
                container.appendChild(px);
            }
        }
    }

    cheekCoords.forEach(([col, row]) => {
        const px = document.createElement('div');
        px.style.left = (col * 16) + 'px';
        px.style.top = (row * 16) + 'px';
        px.style.background = cheekColor;
        container.appendChild(px);
    });

    const whiskerColor = "#8a5a2b";
    const whiskerCoords = [
        [1, 6], [0, 6], [1, 8], [0, 8], [1, 10], [0, 10],
        [16, 6], [17, 6], [16, 8], [17, 8], [16, 10], [17, 10]
    ];
    whiskerCoords.forEach(([col, row]) => {
        const px = document.createElement('div');
        px.style.left = (col * 16) + 'px';
        px.style.top = (row * 16) + 'px';
        px.style.background = whiskerColor;
        px.style.width = "16px";
        px.style.height = "5px";
        container.appendChild(px);
    });

    for (let row = 0; row < bowMap.length; row++) {
        for (let col = 0; col < bowMap[row].length; col++) {
            const val = bowMap[row][col];
            if (val !== "0") {
                const px = document.createElement('div');
                px.style.left = (col * 16) + 'px';
                px.style.top = (row * 16) + 'px';
                px.style.background = bowColors[val];
                container.appendChild(px);
            }
        }
    }
}

document.querySelectorAll('.kitty-pixel').forEach(buildKitty);