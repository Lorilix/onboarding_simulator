document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 NeoCode: Титульный экран');
    
    const titleScreen = document.getElementById('title-screen');
    const startButton = document.getElementById('start-button');
    const continueButton = document.getElementById('continue-button');
    
    // Проверяем наличие сохранения
    function hasSave() {
        return localStorage.getItem('neocode_save') !== null;
    }
    
    // Показываем/скрываем кнопку "Продолжить"
    function updateButtons() {
        if (hasSave() && continueButton) {
            if (startButton) startButton.style.display = 'none';
            continueButton.style.display = 'inline-flex';
        } else if (startButton) {
            startButton.style.display = 'inline-flex';
            if (continueButton) continueButton.style.display = 'none';
        }
    }
    
    // Анимация появления кнопки
    if (startButton) {
        startButton.style.opacity = '0';
        startButton.style.transform = 'translateY(20px)';
        startButton.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }
    
    // Эффект набора текста для заголовка
    const title = document.querySelector('.game-title');
    if (title) {
        const originalText = title.textContent;
        title.textContent = '';
        
        let i = 0;
        const typeWriter = setInterval(() => {
            if (i < originalText.length) {
                title.textContent += originalText.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
                if (startButton) {
                    startButton.style.opacity = '1';
                    startButton.style.transform = 'translateY(0)';
                }
                updateButtons();
            }
        }, 80);
    }
    
    // Кнопка "Начать" — сброс прогресса и начало с 1 блока
    if (startButton) {
        startButton.addEventListener('click', function(e) {
            e.preventDefault();
            startNewGame();
        });
    }
    
    // Кнопка "Продолжить" — переход в меню (выбор главы)
    if (continueButton) {
        continueButton.addEventListener('click', function(e) {
            e.preventDefault();
            continueToMenu();
        });
    }
    
    function startNewGame() {
        // Спрашиваем подтверждение, если есть сохранение
        if (hasSave() && !confirm('Начать новую игру? Весь прогресс будет потерян.')) {
            return;
        }
        
        // Очищаем сохранения
        localStorage.removeItem('neocode_save');
        localStorage.removeItem('neocode_email_block');
        
        // Анимация перехода
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 500);
    }
    
    function continueToMenu() {
        // Переходим в меню выбора глав
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 500);
    }
    
    // Эффекты на титульном экране
    const decorElement = document.querySelector('.title-decoration');
    if (decorElement) {
        const decorations = ['✨', '🌟', '💫', '⚡', '🎮', '👾', '🚀', '💻'];
        
        setInterval(() => {
            const star = document.createElement('div');
            star.style.position = 'absolute';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.fontSize = (Math.random() * 20 + 10) + 'px';
            star.style.opacity = '0.6';
            star.style.pointerEvents = 'none';
            star.style.zIndex = '10';
            star.textContent = decorations[Math.floor(Math.random() * decorations.length)];
            star.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
            
            decorElement.appendChild(star);
            setTimeout(() => star.remove(), 3000);
        }, 1000);
    }
    
    // Enter
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (continueButton && continueButton.style.display !== 'none') {
                continueButton.click();
            } else if (startButton) {
                startButton.click();
            }
        }
    });
    
    // Добавляем анимацию
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(5deg); }
        }
    `;
    document.head.appendChild(style);
    
    updateButtons();
});