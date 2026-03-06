const selections = {
    flowers: null,
    kitten: null,
    house: null,
    treats: null
};

const selectionData = {
    flowers: {
        'Розы': { img: 'images/flowers/roses.jpg', emoji: '🌹' },
        'Тюльпаны': { img: 'images/flowers/tulips.jpg', emoji: '🌷' },
        'Пионы': { img: 'images/flowers/peonies.jpg', emoji: '🌺' },
        'Ромашки': { img: 'images/flowers/romashki.jpg', emoji: '💐' }
    },
    kitten: {
        'Рыжего котёнка': { img: 'images/kitten/ginger.jpg', emoji: '🐈' },
        'Тому': { img: 'images/kitten/toma.jpg', emoji: '🐈‍⬛' },
        'Белого котёнка': { img: 'images/kitten/white.jpg', emoji: '🐱' },
        'Серого котёнка': { img: 'images/kitten/gray.jpg', emoji: '😺' }
    },
    house: {
        'Уютный коттедж': { img: 'images/house/cottage.jpg', emoji: '🏠' },
        'Дом у моря': { img: 'images/house/beach.jpg', emoji: '🏖️' },
        'Замок': { img: 'images/house/castle.jpg', emoji: '🏰' },
        'Дом в лесу': { img: 'images/house/forest.jpg', emoji: '🌲' }
    },
    treats: {
        'Торт': { img: 'images/treats/cake.jpg', emoji: '🎂' },
        'Мороженое': { img: 'images/treats/icecream.jpg', emoji: '🍦' },
        'Шоколадный сыр': { img: 'images/treats/sir.jpg', emoji: '🍫' },
        'Пирожные': { img: 'images/treats/cupcakes.jpg', emoji: '🧁' }
    }
};

const collageLabels = {
    flowers: 'Цветы',
    kitten: 'Котёнок',
    house: 'Дом',
    treats: 'Сладости'
};

function createHearts() {
    const heartsContainer = document.getElementById('heartsBg');
    const hearts = ['💕', '💖', '💗', '💓', '💞', '💘', '❤️', '🩷'];

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.animationDuration = (6 + Math.random() * 4) + 's';
        heartsContainer.appendChild(heart);
    }
}

function nextScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    document.getElementById('screen-' + screenName).classList.add('active');

    if (screenName === 'final') {
        showSummary();
        createCelebration();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectOption(category, value, element) {
    selections[category] = value;

    const parent = element.parentElement;
    parent.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('selected');
    });
    element.classList.add('selected');

    const btnId = 'btn-' + category;
    const btn = document.getElementById(btnId);
    if (btn) {
        btn.disabled = false;
    }

    createSparkles(element);
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
        sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1000);
    }
}

function showSummary() {
    const collage = document.getElementById('collage');
    const categories = ['flowers', 'kitten', 'house', 'treats'];

    collage.innerHTML = categories.map(cat => {
        const value = selections[cat];
        const data = selectionData[cat][value];
        const label = collageLabels[cat];

        return `
            <div class="collage-item">
                <img src="${data.img}" alt="${value}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                <div class="collage-emoji" style="display:none">${data.emoji}</div>
            </div>
        `;
    }).join('');
}

function createCelebration() {
    const colors = ['#e91e63', '#ff4081', '#ff80ab', '#ff4081', '#e91e63'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: confettiFall ${3 + Math.random() * 2}s linear forwards;
                z-index: 1000;
            `;
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 100);
    }

    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    createClickbaitArrows();
}

function createClickbaitArrows() {
    const arrow = document.querySelector('.clickbait-arrow-big');
    if (!arrow) return;

    function updateArrow() {
        const catBtn = document.querySelector('.cat-btn');
        if (!catBtn) return;

        const btnRect = catBtn.getBoundingClientRect();
        const btnCenterX = btnRect.left + btnRect.width / 2;
        const btnCenterY = btnRect.top + btnRect.height / 2;

        const arrowRect = arrow.getBoundingClientRect();
        const arrowX = arrowRect.left + arrowRect.width / 2;
        const arrowY = arrowRect.top + arrowRect.height / 2;

        // Calculate rotation to point at button
        const dx = btnCenterX - arrowX;
        const dy = btnCenterY - arrowY;
        const rotation = Math.atan2(dy, dx) * 180 / Math.PI - 90;
        arrow.style.transform = `rotate(${rotation}deg)`;
    }

    // Wait for screen to fully render
    setTimeout(() => {
        updateArrow();
        setInterval(updateArrow, 100);
    }, 100);
}

function showCatGif() {
    const overlay = document.getElementById('catOverlay');
    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.add('active'), 10);
}

function hideCatGif() {
    const overlay = document.getElementById('catOverlay');
    overlay.classList.remove('active');
    setTimeout(() => overlay.style.display = 'none', 300);
}

document.addEventListener('DOMContentLoaded', () => {
    createHearts();
});
