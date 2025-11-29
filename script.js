// Создаем сакуру (оптимизированная версия)
function createSakura() {
    if (document.querySelectorAll('.sakura').length > 15) return;
    
    const sakura = document.createElement('div');
    sakura.className = 'sakura';
    sakura.innerHTML = Math.random() > 0.5 ? '🌸' : '🎴';
    sakura.style.left = Math.random() * 100 + 'vw';
    sakura.style.animationDuration = (Math.random() * 3 + 4) + 's';
    sakura.style.fontSize = (Math.random() * 8 + 12) + 'px';
    document.body.appendChild(sakura);

    setTimeout(() => {
        if (sakura.parentNode) {
            sakura.remove();
        }
    }, 7000);
}

// Создаем японские фонарики (только для больших экранов)
function createLanterns() {
    if (window.innerWidth < 768) return;
    
    const lanternLeft = document.createElement('div');
    lanternLeft.className = 'lantern left';
    lanternLeft.innerHTML = '🏮';
    document.body.appendChild(lanternLeft);

    const lanternRight = document.createElement('div');
    lanternRight.className = 'lantern right';
    lanternRight.innerHTML = '🏮';
    document.body.appendChild(lanternRight);
}

// Создаем волны
function createWave() {
    const wave = document.createElement('div');
    wave.className = 'wave';
    document.body.appendChild(wave);
}

// Оптимизированная функция показа элементов
function showElements() {
    const elements = [
        'apology1', 'flower1', 'apology2', 'apology3', 
        'flower4', 'apology4', 'apology5'
    ];
    
    elements.forEach((id, index) => {
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) {
                element.classList.add('visible');
                // Плавная прокрутка к новым элементам на мобильных
                if (index === elements.length - 1 && window.innerWidth < 768) {
                    setTimeout(() => {
                        element.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'nearest'
                        });
                    }, 300);
                }
            }
        }, index * 500);
    });
}

// Оптимизированные функции для кнопок
function showDeepApology() {
    document.getElementById('deepApology').classList.remove('hidden');
    
    const elements = ['apology6', 'apology7', 'flower2', 'apology8'];
    elements.forEach((id, index) => {
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) element.classList.add('visible');
        }, index * 400);
    });
    
    setTimeout(() => {
        document.getElementById('deepApology').scrollIntoView({ 
            behavior: 'smooth',
            block: window.innerWidth < 768 ? 'start' : 'center'
        });
    }, 1500);
}

function showFinalApology() {
    document.getElementById('finalApology').classList.remove('hidden');
    
    setTimeout(() => {
        document.getElementById('apology9').classList.add('visible');
    }, 300);
    
    setTimeout(() => {
        document.getElementById('finalApology').scrollIntoView({ 
            behavior: 'smooth',
            block: window.innerWidth < 768 ? 'start' : 'center'
        });
    }, 500);
}

function acceptApology() {
    document.getElementById('accepted').classList.remove('hidden');
    document.getElementById('deepApology').classList.add('hidden');
    
    // Умеренное количество сакуры на мобильных
    const count = window.innerWidth < 768 ? 15 : 25;
    for(let i = 0; i < count; i++) {
        setTimeout(createSakura, i * 80);
    }
    
    setTimeout(() => {
        document.getElementById('accepted').scrollIntoView({ 
            behavior: 'smooth',
            block: window.innerWidth < 768 ? 'start' : 'center'
        });
    }, 300);
}

// Оптимизация для мобильных устройств
function optimizeForMobile() {
    // Уменьшаем количество анимаций на слабых устройствах
    const isLowPerfDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isLowPerfDevice) {
        // Реже создаем сакуру
        setInterval(createSakura, 500);
    } else {
        setInterval(createSakura, 300);
    }
}

// Загрузка страницы
window.onload = function() {
    createLanterns();
    createWave();
    
    // Стартовая сакура
    const initialSakura = window.innerWidth < 768 ? 12 : 20;
    for(let i = 0; i < initialSakura; i++) {
        setTimeout(createSakura, i * 150);
    }
    
    showElements();
    optimizeForMobile();
    
    document.body.style.overflowY = 'auto';
    document.documentElement.style.overflowY = 'auto';
}

// Обработчик изменения ориентации
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});