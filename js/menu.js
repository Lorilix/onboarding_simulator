// menu.js - Полная версия с последовательной разблокировкой

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 NeoCode: Меню выбора глав');
    
    // ==================== СОСТОЯНИЕ ПРОГРЕССА ====================
    // Каждый элемент имеет свой флаг прохождения
    let progress = {
        intro: false,      // Вступление
        chapter1: false,   // Карта связей
        break1: false,     // Перерыв 1
        chapter2: false,   // Стиль общения
        break2: false,     // Перерыв 2
        chapter3: false,   // Деловые письма
        break3: false,     // Перерыв 3
        chapter4: false,   // KPI и приоритеты
        final: false       // Финал
    };
    
    // Маппинг ID элементов на флаги и URL
const chaptersConfig = [
    { id: 'chapter-intro', flag: 'intro', url: 'novel.html', name: 'Вступление', requires: null },
    { id: 'chapter-1', flag: 'chapter1', url: 'novel-block1.html', name: 'Глава 1 (Карта связей)', requires: 'intro' },
    { id: 'break-1', flag: 'break1', url: 'between-blocks.html', name: 'Перерыв 1', requires: 'chapter1' },
    { id: 'chapter-2', flag: 'chapter2', url: 'novel-block2.html', name: 'Глава 2 (Стиль общения)', requires: 'break1' },
    { id: 'break-2', flag: 'break2', url: 'between-blocks2.html', name: 'Перерыв 2', requires: 'chapter2' },
    { id: 'chapter-3', flag: 'chapter3', url: 'novel-block3.html', name: 'Глава 3 (Деловые письма)', requires: 'break2' },
    { id: 'break-3', flag: 'break3', url: 'between-blocks3.html', name: 'Перерыв 3', requires: 'chapter3' },
    { id: 'chapter-4', flag: 'chapter4', url: 'novel-block4.html', name: 'Глава 4 (KPI и приоритеты)', requires: 'break3' },
    { id: 'chapter-final', flag: 'final', url: 'novel-final.html', name: 'Финал', requires: 'chapter4' }
];
    
    // DOM элементы
    const titleScreen = document.getElementById('title-screen');
    const mainMenu = document.getElementById('main-menu');
    const startButton = document.getElementById('start-button');
    const continueButton = document.getElementById('continue-button');
    
    // ==================== ЗАГРУЗКА ПРОГРЕССА ====================
    function loadProgress() {
        const saved = localStorage.getItem('neocode_save');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                const lastBlock = data.lastBlock;
                
                // Определяем, что пройдено, по lastBlock
                // Вступление считается пройденным, если есть любой прогресс
                if (lastBlock) progress.intro = true;
                
                // Пройденные блоки
                if (lastBlock === 'relations_map' || data.stats) {
                    progress.chapter1 = true;
                    progress.intro = true;
                }
                if (lastBlock === 'style_communication') progress.chapter2 = true;
                if (lastBlock === 'email_block') progress.chapter3 = true;
                if (lastBlock === 'kpi_simulator' || data.careerPath) progress.chapter4 = true;
                
                // Перерывы
                if (lastBlock === 'between_1') progress.break1 = true;
                if (lastBlock === 'between_2') progress.break2 = true;
                if (lastBlock === 'between_3') progress.break3 = true;
                
                // Дополнительные флаги
                if (localStorage.getItem('neocode_email_completed') === 'true') progress.chapter3 = true;
                
                // Финал — если пройдена глава 4
                if (progress.chapter4) progress.final = true;
                
                console.log('📀 Прогресс загружен:', progress);
                updateAllChaptersStatus();
                updateProgressBar();
                return true;
            } catch(e) {
                console.error('Ошибка загрузки прогресса:', e);
            }
        }
        return false;
    }
    
    // ==================== РАЗБЛОКИРОВКА ГЛАВ ====================
  function isChapterUnlocked(chapter) {
    return true;
    // if (!chapter.requires) return true;
    
    // // Последовательная разблокировка: каждый следующий открывается после прохождения предыдущего
    // switch(chapter.id) {
    //     case 'chapter-1': return progress.intro === true;
    //     case 'break-1': return progress.chapter1 === true;
    //     case 'chapter-2': return progress.break1 === true;
    //     case 'break-2': return progress.chapter2 === true;
    //     case 'chapter-3': return progress.break2 === true;
    //     case 'break-3': return progress.chapter3 === true;
    //     case 'chapter-4': return progress.break3 === true;
    //     case 'chapter-final': return progress.chapter4 === true;
    //     default: return false;
    // }
}
    
    function updateAllChaptersStatus() {
        chaptersConfig.forEach(chapter => {
            const element = document.getElementById(chapter.id);
            if (!element) return;
            
            const isUnlocked = isChapterUnlocked(chapter);
            const isCompleted = progress[chapter.flag];
            
            if (!isUnlocked) {
                element.classList.add('disabled');
                updateChapterStatusText(element, '🔒 ' + getRequiresText(chapter.requires));
            } else {
                element.classList.remove('disabled');
                if (isCompleted) {
                    updateChapterStatusText(element, '✓ Пройдено');
                } else {
                    updateChapterStatusText(element, '✨ Доступно ✨');
                }
            }
        });
    }
    
    function getRequiresText(requiresFlag) {
        const map = {
            'intro': 'Вступления',
            'chapter1': 'Главы 1',
            'break1': 'Перерыва 1',
            'chapter2': 'Главы 2',
            'break2': 'Перерыва 2',
            'chapter3': 'Главы 3',
            'break3': 'Перерыва 3',
            'chapter4': 'Главы 4'
        };
        return map[requiresFlag] || 'предыдущей главы';
    }
    
    function updateChapterStatusText(element, text) {
        const statusSpan = element.querySelector('.chapter-status span');
        if (statusSpan) {
            statusSpan.textContent = text;
            if (text === '✓ Пройдено') {
                statusSpan.className = 'status-completed';
            } else if (text.includes('✨')) {
                statusSpan.className = 'status-available';
            } else {
                statusSpan.className = 'status-locked';
            }
        }
    }
    
    // ==================== ПРОГРЕСС-БАР ====================
    function updateProgressBar() {
        const completedChapters = chaptersConfig.filter(c => progress[c.flag]).length;
        const totalChapters = chaptersConfig.length;
        const percent = (completedChapters / totalChapters) * 100;
        
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            progressFill.style.width = `${percent}%`;
        }
        
        const progressLabel = document.querySelector('.progress-label');
        if (progressLabel) {
            if (completedChapters === 0) {
                progressLabel.textContent = '🌟 Начните своё приключение';
            } else if (completedChapters === totalChapters) {
                progressLabel.textContent = '🎉 Онбординг пройден! 🎉';
            } else {
                progressLabel.textContent = `📊 Прогресс: ${completedChapters} из ${totalChapters} глав`;
            }
        }
    }
    
    // ==================== КНОПКА ПРОДОЛЖИТЬ ====================
    function checkContinueButton() {
        const hasProgress = loadProgress();
        
        if (hasProgress && continueButton) {
            if (startButton) startButton.style.display = 'none';
            continueButton.style.display = 'inline-flex';
            
            const newContinueBtn = continueButton.cloneNode(true);
            continueButton.parentNode.replaceChild(newContinueBtn, continueButton);
            
            newContinueBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                continueGame();
            });
        } else if (startButton) {
            startButton.style.display = 'inline-flex';
            if (continueButton) continueButton.style.display = 'none';
        }
    }
    
    function continueGame() {
        try {
            const saved = localStorage.getItem('neocode_save');
            if (!saved) {
                startNewGame();
                return;
            }
            
            const saveData = JSON.parse(saved);
            const lastBlock = saveData.lastBlock;
            
            const targetMap = {
                'relations_map': 'novel-block1.html',
                'style_communication': 'novel-block2.html',
                'email_block': 'novel-block3.html',
                'kpi_simulator': 'novel-block4.html',
                'career_path': 'novel-block4.html',
                'between_1': 'between-blocks.html',
                'between_2': 'between-blocks2.html',
                'between_3': 'between-blocks3.html'
            };
            
            let targetUrl = targetMap[lastBlock] || 'novel-block1.html';
            
            // Проверяем, что глава вообще существует
            if (lastBlock === 'email_block') targetUrl = 'novel-block3.html';
            if (lastBlock === 'kpi_simulator' || lastBlock === 'career_path') targetUrl = 'novel-block4.html';
            
            console.log(`🔄 Продолжаем с: ${lastBlock} → ${targetUrl}`);
            
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 500);
        } catch(e) {
            console.error('Ошибка продолжения игры:', e);
            startNewGame();
        }
    }
    
    function startNewGame() {
        if (confirm('Начать новую игру? Весь прогресс будет потерян.')) {
            localStorage.removeItem('neocode_save');
            localStorage.removeItem('neocode_email_block');
            localStorage.removeItem('neocode_email_completed');
            
            // Сбрасываем прогресс
            Object.keys(progress).forEach(key => progress[key] = false);
            
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = 'novel-block1.html';
            }, 500);
        }
    }
    
    // ==================== НАВИГАЦИЯ ПО ГЛАВАМ ====================
    function setupChapterNavigation() {
        chaptersConfig.forEach(chapter => {
            const element = document.getElementById(chapter.id);
            if (!element) return;
            
            const card = element.querySelector('.chapter-card');
            if (!card) return;
            
            const newCard = card.cloneNode(true);
            card.parentNode.replaceChild(newCard, card);
            
            newCard.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const isUnlocked = isChapterUnlocked(chapter);
                
                if (!isUnlocked) {
                    showLockedMessage(chapter.name);
                    return;
                }
                
                this.style.transform = 'scale(0.95)';
                this.style.backgroundColor = 'rgba(0, 210, 255, 0.2)';
                
                setTimeout(() => {
                    window.location.href = chapter.url;
                }, 300);
            });
        });
    }
    
    function showLockedMessage(chapterName) {
        const message = `🔒 "${chapterName}" станет доступен после прохождения предыдущего`;
        
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.9);
            color: #ffd700;
            padding: 12px 24px;
            border-radius: 40px;
            font-size: 0.9rem;
            z-index: 10000;
            border: 1px solid #ffd700;
            white-space: nowrap;
            animation: fadeOut 2s ease forwards;
            font-family: 'Nunito', sans-serif;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 2000);
    }
    
    // ==================== ТИТУЛЬНЫЙ ЭКРАН ====================
    function initTitleScreen() {
        if (!startButton) return;
        
        startButton.style.opacity = '0';
        startButton.style.transform = 'translateY(20px)';
        startButton.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        const title = document.querySelector('.game-title');
        if (title && !title.dataset.animated) {
            title.dataset.animated = 'true';
            const originalText = title.textContent;
            title.textContent = '';
            
            let i = 0;
            const typeWriter = setInterval(() => {
                if (i < originalText.length) {
                    title.textContent += originalText.charAt(i);
                    i++;
                } else {
                    clearInterval(typeWriter);
                    startButton.style.opacity = '1';
                    startButton.style.transform = 'translateY(0)';
                }
            }, 80);
        } else {
            startButton.style.opacity = '1';
            startButton.style.transform = 'translateY(0)';
        }
        
        startButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            startGame();
        });
    }
    
    function startGame() {
        if (!titleScreen) return;
        
        titleScreen.style.opacity = '0';
        titleScreen.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            titleScreen.classList.add('hidden');
            if (mainMenu) {
                mainMenu.classList.remove('hidden');
                mainMenu.style.opacity = '0';
                mainMenu.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    mainMenu.style.opacity = '1';
                    mainMenu.style.transform = 'translateY(0)';
                }, 100);
            }
        }, 800);
    }
    
    // ==================== БОНУСНАЯ КАРТОЧКА ====================
    function setupBonusCard() {
        const bonusSketches = document.getElementById('bonus-sketches');
        if (bonusSketches) {
            bonusSketches.addEventListener('click', function() {
                window.location.href = 'sketches.html';
            });
        }
    }
    
    // ==================== КНОПКА СБРОСА ====================
    function addResetButton() {
        const footer = document.querySelector('.story-footer');
        if (footer && !document.getElementById('reset-progress')) {
            const resetBtn = document.createElement('button');
            resetBtn.id = 'reset-progress';
            resetBtn.textContent = '🔄 Сбросить весь прогресс';
            resetBtn.style.cssText = `
                display: block;
                margin: 20px auto 0;
                background: rgba(255, 100, 100, 0.2);
                border: 1px solid #ff6464;
                color: #ff6464;
                padding: 10px 25px;
                border-radius: 30px;
                cursor: pointer;
                font-family: 'Ubuntu', sans-serif;
                font-size: 0.85rem;
                transition: all 0.3s;
            `;
            resetBtn.addEventListener('mouseenter', () => {
                resetBtn.style.background = 'rgba(255, 100, 100, 0.4)';
                resetBtn.style.transform = 'translateY(-2px)';
            });
            resetBtn.addEventListener('mouseleave', () => {
                resetBtn.style.background = 'rgba(255, 100, 100, 0.2)';
                resetBtn.style.transform = 'translateY(0)';
            });
            resetBtn.addEventListener('click', () => {
                if (confirm('⚠️ ВНИМАНИЕ! Весь прогресс будет безвозвратно удалён. Вы уверены?')) {
                    localStorage.removeItem('neocode_save');
                    localStorage.removeItem('neocode_email_block');
                    localStorage.removeItem('neocode_email_completed');
                    alert('✅ Прогресс сброшен. Страница будет перезагружена.');
                    location.reload();
                }
            });
            footer.appendChild(resetBtn);
        }
    }
    
    // ==================== ОБРАБОТЧИК ENTER ====================
    function initKeyboardControls() {
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                
                if (titleScreen && !titleScreen.classList.contains('hidden')) {
                    if (continueButton && continueButton.style.display !== 'none') {
                        continueButton.click();
                        return;
                    }
                    if (startButton && startButton.style.display !== 'none') {
                        startButton.click();
                        return;
                    }
                }
                
                if (mainMenu && !mainMenu.classList.contains('hidden')) {
                    const firstAvailable = chaptersConfig.find(ch => isChapterUnlocked(ch) && !progress[ch.flag]);
                    if (firstAvailable) {
                        const element = document.getElementById(firstAvailable.id);
                        const card = element?.querySelector('.chapter-card');
                        if (card) card.click();
                    }
                }
            }
        });
    }
    
    // ==================== ЭФФЕКТЫ ====================
    function initTitleEffects() {
        const decorElement = document.querySelector('.title-decoration');
        if (!decorElement) return;
        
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
    
    // ==================== ЗАПУСК ====================
    function init() {
        console.log('🚀 Инициализация меню...');
        
        initTitleScreen();
        initTitleEffects();
        initKeyboardControls();
        
        setTimeout(() => {
            loadProgress();
            setupChapterNavigation();
            setupBonusCard();
            addResetButton();
            updateAllChaptersStatus();
            updateProgressBar();
            checkContinueButton();
        }, 100);
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                0% { opacity: 1; transform: translateX(-50%) translateY(0); }
                70% { opacity: 1; }
                100% { opacity: 0; transform: translateX(-50%) translateY(-20px); display: none; }
            }
            @keyframes float {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                50% { transform: translateY(-15px) rotate(5deg); }
            }
            .status-completed {
                color: #00ff9d;
                background: rgba(0, 255, 157, 0.15);
                padding: 4px 12px;
                border-radius: 20px;
                border: 1px solid rgba(0, 255, 157, 0.3);
            }
            .status-available {
                color: #00d2ff;
                background: rgba(0, 210, 255, 0.15);
                padding: 4px 12px;
                border-radius: 20px;
                border: 1px solid rgba(0, 210, 255, 0.3);
            }
            .status-locked {
                color: #ff6b6b;
                background: rgba(255, 107, 107, 0.15);
                padding: 4px 12px;
                border-radius: 20px;
                border: 1px solid rgba(255, 107, 107, 0.3);
            }
        `;
        document.head.appendChild(style);
        
        console.log('✅ Меню успешно инициализировано');
    }
    
    init();
});