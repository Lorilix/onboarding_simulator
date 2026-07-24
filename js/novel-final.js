// novel-final.js - Финальный блок с разными концовками

window.addEventListener('load', () => {
    console.log('=== ЗАГРУЗКА ФИНАЛА ===');
    
    try {
        const game = new FinalBlock();
        window.game = game;
        console.log('✅ Финал успешно запущен!');
    } catch (error) {
        console.error('❌ Ошибка запуска:', error);
    }
});

class FinalBlock {
    constructor() {
        this.currentSceneId = null;
        this.currentSceneIndex = 0;
        this.currentDialogIndex = 0;
        this.isTyping = false;
        this.autoMode = false;
        this.skipMode = false;
        this.dialogSpeed = 30;
        this.dialogHistory = [];
        this.typingInterval = null;
        this.skipConfirmShown = false;
        this.isTransitioning = false;
this.dialogTimeout = null;
this.choiceTimeout = null;
this.autoChoiceTimeout = null;
        // Загружаем выбранный путь и отношения
        this.careerPath = null;
        this.relations = {};
        this.loadProgress();
        
        // DOM элементы
        this.elements = {
            background: document.getElementById('background'),
            charactersContainer: document.querySelector('.characters'),
            speakerName: document.getElementById('speaker-name'),
            dialogText: document.querySelector('.text-content'),
            typingIndicator: document.querySelector('.text-typing-indicator'),
            choicesContainer: document.getElementById('choices'),
            pauseMenu: document.getElementById('pause-menu'),
            dialogLog: document.getElementById('dialog-log'),
            logContent: document.getElementById('log-content'),
            menuBtn: document.getElementById('menu-btn'),
            continueBtn: document.getElementById('continue-btn'),
            mainmenuBtn: document.getElementById('mainmenu-btn'),
            restartBtn: document.getElementById('restart-btn'),
            closeLog: document.getElementById('close-log'),
            logBtn: document.getElementById('log-btn'),
            skipBtn: document.getElementById('skip-btn'),
            autoBtn: document.getElementById('auto-btn'),
            skipConfirm: document.getElementById('skip-confirm'),
            skipYes: document.getElementById('skip-yes'),
            skipNo: document.getElementById('skip-no'),
            skipProgress: document.getElementById('skip-progress')
        };
        
        // Изображения
        this.images = {
            backgrounds: {
                office: 'assets/backgrounds/office.webp',
                sunset: 'assets/backgrounds/sunset.webp',
                final: 'assets/backgrounds/final.webp'
            },
            characters: {
                nova: {
                    normal: 'assets/characters/nova-normal.png',
                    smile: 'assets/characters/nova-smile.png',
                    thinking: 'assets/characters/nova-thinking.png',
                    laugh: 'assets/characters/nova-laugh.png',
                    compassion: 'assets/characters/nova-compassion.png'
                },
                timlid: {
                    normal: 'assets/characters/timlid-normal.png',
                    smile: 'assets/characters/timlid-smile.png',
                    angry: 'assets/characters/timlid-angry.png',
                    thinking: 'assets/characters/timlid-thinking.png',
                    approving: 'assets/characters/timlid-approving.png'
                },
                hr: {
                    normal: 'assets/characters/hr-normal.png',
                    happy: 'assets/characters/hr-happy.png',
                    upset: 'assets/characters/hr-upset.png',
                    surprise: 'assets/characters/hr-surprise.png',
                    concerned: 'assets/characters/hr-concerned.png'
                },
                sysadmin: {
                    normal: 'assets/characters/sysadmin-normal.png',
                    smile: 'assets/characters/sysadmin-smile.png',
                    annoyed: 'assets/characters/sysadmin-annoyed.png',
                    surprise: 'assets/characters/sysadmin-surprise.png',
                    tired: 'assets/characters/sysadmin-tired.png'
                },
                senior_dev: {
                    normal: 'assets/characters/senior_dev-normal.png',
                    smile: 'assets/characters/senior_dev-smile.png',
                    disappointed: 'assets/characters/senior_dev-disappointed.png',
                    thinking: 'assets/characters/senior_dev-thinking.png',
                    excited: 'assets/characters/senior_dev-excited.png'
                }
            }
        };
        
        // Создаём историю
        this.story = this.createStory();
        
        // Инициализация
        this.init();
    }
    
    loadProgress() {
        const saved = localStorage.getItem('neocode_save');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.careerPath = data.careerPath;
                this.relations = data.relations || {};
                console.log('📀 Загружен путь:', this.careerPath);
                console.log('📀 Отношения:', this.relations);
            } catch(e) {
                console.error('Ошибка загрузки:', e);
            }
        }
    }
    
    init() {
        console.log('🏆 Финальный блок инициализирован');
        this.addAnimationsStyles();
        this.addChoiceStyles();
        this.addLogStyles();
        this.preloadImages();
        this.loadSceneById('final_start');
        this.setupEventListeners();
        this.setupSkipFunctionality();
        this.showInitialAnimations();
    }
    
    createStory() {
        // Получаем текст финала в зависимости от выбранного пути
        const finalTexts = this.getFinalTexts();
        
        return [
            // === НАЧАЛО ФИНАЛА ===
            {
                id: 'final_start',
                background: 'sunset',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Вот и подошёл к концу твой первый день в NeoCode.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Ты прошёл все испытания, познакомилась с командой и сделала главный выбор в своей карьере.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Давай подведём итоги...',
                        emotion: 'thinking',
                        choices: [
                            { text: '📊 Показать итоги', nextScene: 'final_summary', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            // === ИТОГИ ОТНОШЕНИЙ ===
            {
                id: 'final_summary',
                background: 'sunset',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: this.getRelationsSummary(),
                        emotion: 'normal',
                        choices: [
                            { text: '🎯 Что дальше?', nextScene: 'final_path_result', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            // === РЕЗУЛЬТАТ ВЫБОРА ПУТИ ===
            {
                id: 'final_path_result',
                background: 'sunset',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: finalTexts.intro,
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: this.getMentorName(),
                        text: finalTexts.mentorSpeech,
                        emotion: this.getMentorEmotion(),
                        showCharacter: this.getMentorId(),
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: finalTexts.novaComment,
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Твой путь только начинается. NeoCode ждёт твоих побед!',
                        emotion: 'laugh',
                        choices: [
                            { text: '🎨 Посмотреть бонусные иллюстрации', nextScene: 'bonus_hint', emotion: 'smile' },
                            { text: '🏠 В главное меню', nextScene: 'back_to_menu', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === БОНУСНАЯ ПОДСКАЗКА ===
            {
                id: 'bonus_hint',
                background: 'office',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: '🎨 В разделе "Эскизы персонажей" тебя ждут особые иллюстрации, открытые твоим выбором!',
                        emotion: 'smile',
                        choices: [
                            { text: '✨ Перейти к бонусному контенту', nextScene: 'go_to_sketches', emotion: 'excited' },
                            { text: '🏠 В главное меню', nextScene: 'back_to_menu', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === ВЫХОД ===
            {
                id: 'back_to_menu',
                background: 'office',
                characters: [],
                dialogs: [],
                onLoad: () => {
                    setTimeout(() => {
                        window.location.href = 'menu.html';
                    }, 500);
                }
            },
            {
                id: 'go_to_sketches',
                background: 'office',
                characters: [],
                dialogs: [],
                onLoad: () => {
                    setTimeout(() => {
                        window.location.href = 'sketches.html';
                    }, 500);
                }
            }
        ];
    }
    
    // ==================== ТЕКСТЫ В ЗАВИСИМОСТИ ОТ ПУТИ ====================
    
    getFinalTexts() {
    const path = this.careerPath?.path || '';
    const mentor = this.careerPath?.mentor || '';
    
    // Путь технаря (Катя) — душевный, поддерживающий
    if (path.includes('технаря') || mentor === 'Катя') {
        return {
            intro: '💻 Ты выбрала путь технаря. Код, архитектура, бессонные ночи за интересными задачами... Это твоя стихия.',
            mentorSpeech: '(улыбается, тепло) Знаешь... я вижу в тебе себя. Такую же упёртую, любопытную, готовую копать до самой сути. Я научу тебя не просто писать код, а создавать решения, которыми будут гордиться. Ты справишься. Я в тебя верю.',
            novaComment: 'Катя редко открывается. Она правда видит в тебе родственную душу. Это большая честь.'
        };
    }
    
    // Путь менеджера (Максим) — строгий, но отеческий
    if (path.includes('менеджера') || mentor === 'Максим') {
        return {
            intro: '📋 Ты выбрала путь менеджера. Управление, ответственность, забота о людях. Нелёгкая, но благородная дорога.',
            mentorSpeech: '(смотрит прямо, но в глазах тепло) Я не из тех, кто раздаёт похвалы. Но ты... ты меня удивила. У тебя есть чутьё на людей. Я научу тебя принимать сложные решения и нести за них ответ. Буду рядом, пока ты не встанешь на ноги. А потом... посмотрим.',
            novaComment: 'Максим не каждому доверяет. Он видит в тебе потенциал. Гордись этим.'
        };
    }
    
    // Путь предпринимателя (София) — эмоциональный, тёплый
    if (path.includes('предпринимателя') || mentor === 'София') {
        return {
            intro: '🚀 Ты выбрала путь предпринимателя. Смелость, риски, вера в себя. Это путь тех, кто меняет мир.',
            mentorSpeech: '(сияет, но на глазах слёзы) Ой, я так рада! Знаешь... я всегда мечтала поддержать кого-то смелого. Ты — моя гордость. У меня столько идей, связей, знакомых! Вместе мы сделаем что-то невероятное. Я всегда буду рядом, в трудную минуту. Спасибо, что позволила мне быть частью твоего пути.',
            novaComment: 'София светится. Ты дала ей возможность мечтать вместе с тобой. Это бесценно.'
        };
    }
    
    // Путь архитектора (Лёша) — немногословный, но тёплый
    if (path.includes('архитектора') || mentor === 'Лёша') {
        return {
            intro: '🔧 Ты выбрала путь архитектора. Стабильность, надёжность, фундамент. Без таких людей мир бы рухнул.',
            mentorSpeech: '(молчит несколько секунд, потом кивает) Неожиданно. Думал, все бегут к Кате или Максиму. А ты... ко мне. (пауза) Я редко кого подпускаю близко. Но тебе доверю. Научу строить системы, которые не падают. И... спасибо. Что не побоялась.',
            novaComment: 'Лёша сказал больше, чем за всю неделю. Тронул его сердце. Это очень много значит.'
        };
    }
    
    // По умолчанию (если путь не выбран) — универсальный
    return {
        intro: '🌟 Ты прошла все испытания! Теперь ты часть команды NeoCode.',
        mentorSpeech: 'Поздравляю с успешным прохождением онбординга! Команда приняла тебя как свою. Удачи в твоём пути!',
        novaComment: 'Я горжусь тобой! Впереди много интересного. Добро пожаловать в NeoCode!'
    };
}
    
    getMentorName() {
        const mentor = this.careerPath?.mentor || '';
        if (mentor === 'Катя') return 'Катя';
        if (mentor === 'Максим') return 'Максим';
        if (mentor === 'София') return 'София';
        if (mentor === 'Лёша') return 'Лёша';
        return 'Nova';
    }
    
    getMentorId() {
        const mentor = this.careerPath?.mentor || '';
        if (mentor === 'Катя') return 'senior_dev';
        if (mentor === 'Максим') return 'timlid';
        if (mentor === 'София') return 'hr';
        if (mentor === 'Лёша') return 'sysadmin';
        return 'nova';
    }
    
    getMentorEmotion() {
        const mentor = this.careerPath?.mentor || '';
        if (mentor === 'Катя') return 'excited';
        if (mentor === 'Максим') return 'approving';
        if (mentor === 'София') return 'happy';
        if (mentor === 'Лёша') return 'smile';
        return 'smile';
    }
    
    getRelationsSummary() {
        const total = Object.values(this.relations).reduce((sum, r) => sum + (r.value || 0), 0);
        let verdict = '';
        
        if (total >= 200) verdict = '🎉 Команда тебя обожает! Ты стала настоящей звездой NeoCode!';
        else if (total >= 100) verdict = '🌟 Отличный старт! Коллеги тебя уважают и ценят.';
        else if (total >= 0) verdict = '👍 Неплохо, но есть куда расти. Продолжай работать над отношениями!';
        else verdict = '😥 Сложный первый день. Постарайся наладить контакт с командой.';
        
        let summary = '📊 **ИТОГИ ОТНОШЕНИЙ:**\n\n';
        
        const names = {
            timlid: 'Максим',
            hr: 'София',
            sysadmin: 'Лёша',
            senior_dev: 'Катя'
        };
        
        for (const [id, rel] of Object.entries(this.relations)) {
            const value = rel.value || 0;
            let status = value >= 70 ? '⭐ Друг' : value >= 40 ? '👍 Хорошие' : value >= 10 ? '👌 Нормальные' : '😐 Напряжённые';
            summary += `${names[id]}: ${value} — ${status}\n`;
        }
        
        summary += `\n${verdict}`;
        return summary;
    }
    
    // ==================== ВСПОМОГАТЕЛЬНЫЕ МЕТОДЫ ====================
    
    findSceneById(sceneId) {
        const index = this.story.findIndex(scene => scene.id === sceneId);
        if (index === -1) {
            console.error(`❌ Сцена с id "${sceneId}" не найдена`);
            return null;
        }
        return { scene: this.story[index], index };
    }
    
    loadSceneById(sceneId) {
        console.log(`🔄 Запрос перехода на сцену: "${sceneId}"`);
        
        const result = this.findSceneById(sceneId);
        if (!result) {
            console.error(`❌ Не удалось найти сцену: "${sceneId}"`);
            setTimeout(() => {
                this.startGame();
            }, 1000);
            return;
        }
        
        const { scene, index } = result;
        
        if (scene.onLoad) {
            scene.onLoad();
        }
        
        this.currentSceneId = sceneId;
        this.currentSceneIndex = index;
        this.currentDialogIndex = 0;
        
        console.log(`🎬 Загружаем сцену: "${scene.id}" (индекс: ${index})`);
        
        this.updateBackground(scene.background);
        this.updateCharacters(scene.characters || []);
        
        setTimeout(() => {
            this.showCurrentDialog();
        }, 800);
    }
    
    updateBackground(bgName) {
        const bgElement = this.elements.background;
        const imageUrl = this.images.backgrounds[bgName];
        
        bgElement.style.opacity = '0';
        
        setTimeout(() => {
            if (imageUrl) {
                bgElement.style.backgroundImage = `url('${imageUrl}')`;
                bgElement.style.backgroundSize = 'cover';
                bgElement.style.backgroundPosition = 'center';
            } else {
                bgElement.style.background = 'linear-gradient(180deg, #0a1a2d 0%, #1a3a5f 100%)';
                bgElement.style.backgroundImage = 'none';
            }
            bgElement.style.transition = 'opacity 0.8s ease';
            bgElement.style.opacity = '1';
        }, 300);
    }
    
    updateCharacters(characterIds) {
        const container = this.elements.charactersContainer;
        container.innerHTML = '';
        
        if (!characterIds || characterIds.length === 0) {
            return;
        }
        
        characterIds.forEach((charId, index) => {
            const characterDiv = this.createCharacterElement(charId);
            container.appendChild(characterDiv);
            
            setTimeout(() => {
                characterDiv.style.opacity = '0';
                characterDiv.style.transform = 'translateY(50px)';
                characterDiv.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                
                requestAnimationFrame(() => {
                    characterDiv.style.opacity = '1';
                    characterDiv.style.transform = 'translateY(0)';
                });
            }, 500 + (index * 300));
        });
    }
    
    createCharacterElement(charId, emotion = null) {
        const characterDiv = document.createElement('div');
        characterDiv.className = `character ${charId}`;
        characterDiv.id = `character-${charId}`;
        
        const img = document.createElement('img');
        img.className = 'character-sprite';
        img.alt = charId;
        
        const targetEmotion = emotion || 'normal';
        if (this.images.characters[charId] && this.images.characters[charId][targetEmotion]) {
            img.src = this.images.characters[charId][targetEmotion];
        } else {
            img.style.width = '220px';
            img.style.height = '280px';
            img.style.backgroundColor = '#667eea';
            img.style.borderRadius = '20px';
            img.style.display = 'flex';
            img.style.alignItems = 'center';
            img.style.justifyContent = 'center';
            img.style.color = 'white';
            img.style.fontSize = '3rem';
            img.textContent = '👤';
        }
        
        characterDiv.appendChild(img);
        return characterDiv;
    }
    
    showCurrentDialog() {
        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];
        
        if (!dialog) {
            console.error('Диалог не найден');
            return;
        }
        
        this.stopCurrentAnimation();
        this.elements.speakerName.textContent = dialog.speaker;
        
        const colors = {
            Nova: '#00d2ff',
            Максим: '#ff9f43',
            София: '#ff6b6b',
            Лёша: '#54a0ff',
            Катя: '#00d2b5'
        };
        if (this.elements.speakerName) {
            this.elements.speakerName.style.color = colors[dialog.speaker] || '#ffffff';
        }
        
        if (dialog.showCharacter) {
            this.showSingleCharacter(dialog.showCharacter, dialog.emotion);
        }
        
        if (dialog.emotion) {
            this.changeCharacterEmotion(this.getCharacterIdByName(dialog.speaker), dialog.emotion);
        }
        
        this.addToHistory(dialog.speaker, dialog.text);
        let text = dialog.text;
        
        if (dialog.choices && dialog.choices.length > 0) {
            this.showTextInstantly(text);
            
            if (this.skipMode) {
                setTimeout(() => {
                    this.autoSelectChoice(dialog.choices[0]);
                }, 300);
                return;
            }
            
            setTimeout(() => {
                this.showChoices(dialog.choices);
                this.elements.choicesContainer.classList.add('active');
            }, 300);
        } else {
            this.typeText(text);
        }
    }
    
    getCharacterIdByName(name) {
        const map = {
            Максим: 'timlid',
            София: 'hr',
            Лёша: 'sysadmin',
            Катя: 'senior_dev',
            Nova: 'nova'
        };
        return map[name] || null;
    }
    
showSingleCharacter(charId, emotion = null) {
const container = this.elements.charactersContainer;

    container.innerHTML = "";

    const characterDiv =
        this.createCharacterElement(charId, emotion);
    characterDiv.style.opacity = "0";
    characterDiv.style.transform = "translateY(50px)";

    container.appendChild(characterDiv);

    requestAnimationFrame(() => {
        characterDiv.style.transition =
            "opacity 0.4s ease, transform 0.4s ease";
        characterDiv.style.opacity = "1";
        characterDiv.style.transform = "translateY(0)";
    });
}
    changeCharacterEmotion(characterId, emotion) {
        const character = document.getElementById(`character-${characterId}`);
        if (!character) return;
        const img = character.querySelector('img');
        if (!img) return;
        
        if (this.images.characters[characterId] && this.images.characters[characterId][emotion]) {
            img.style.opacity = '0';
            setTimeout(() => {
                img.src = this.images.characters[characterId][emotion];
                img.style.opacity = '1';
                img.style.transition = 'opacity 0.3s ease';
            }, 150);
        }
        
        character.style.transform = 'scale(1.05)';
        character.style.transition = 'transform 0.3s ease';
        setTimeout(() => {
            character.style.transform = 'scale(1)';
        }, 300);
    }
    
    typeText(text) {
        if (this.isTyping) return;
        
        this.isTyping = true;
        this.elements.dialogText.innerHTML = '';
        this.elements.typingIndicator.style.display = 'block';
        
        if (this.skipMode) {
            this.showTextInstantly(text);
            return;
        }
        
        this.elements.dialogText.classList.add('text-appear');
        
        let i = 0;
        const typeCharacter = () => {
            if (i < text.length) {
                this.elements.dialogText.innerHTML += text.charAt(i);
                i++;
            }
            if (i >= text.length) {
                this.finishTyping();
            }
        };
        
        this.startTypingInterval(typeCharacter);
    }
    
    startTypingInterval(callback) {
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
        }
        this.typingInterval = setInterval(callback, this.dialogSpeed);
    }
    
    finishTyping() {
        this.isTyping = false;
        this.stopCurrentAnimation();
        this.elements.dialogText.classList.add('typing-complete');
        this.elements.typingIndicator.style.display = 'none';
        setTimeout(() => {
            this.elements.dialogText.classList.remove('text-appear', 'typing-complete');
        }, 500);
        this.showClickHint();
        if (this.autoMode) {
            setTimeout(() => this.nextDialog(), 2000);
        }
    }
    
    stopCurrentAnimation() {
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
            this.typingInterval = null;
        }
        this.isTyping = false;
    }
    
    showTextInstantly(text) {
        this.elements.dialogText.innerHTML = `<p>${text}</p>`;
        this.elements.typingIndicator.style.display = 'none';
        this.stopCurrentAnimation();
    }
    
    nextDialog() {
        if (this.isTransitioning)
        return;
        if (this.skipMode) {
            this.continueToNextDialog();
            return;
        }
        if (this.isTyping) {
            const scene = this.story[this.currentSceneIndex];
            const dialog = scene.dialogs[this.currentDialogIndex];
            this.showTextInstantly(dialog.text);
            return;
        }
        this.continueToNextDialog();
    }
    
    continueToNextDialog() {
    if (this.isTransitioning) return;

    this.isTransitioning = true;

    const scene = this.story[this.currentSceneIndex];

    this.elements.choicesContainer.classList.remove("active");

    if (
        this.currentDialogIndex >= scene.dialogs.length - 1
    ) {
        this.isTransitioning = false;
        return;
    }

    this.currentDialogIndex++;

    clearTimeout(this.dialogTimeout);

    const delay = this.skipMode ? 50 : 250;

    this.dialogTimeout = setTimeout(() => {
        this.showCurrentDialog();
        this.isTransitioning = false;
    }, delay);
}
    
    autoSelectChoice(choice) {
        console.log(`🤖 Автовыбор: ${choice.text}`);
        if (choice.emotion) {
            this.changeCharacterEmotion('nova', choice.emotion);
        }
        setTimeout(() => {
            this.loadSceneById(choice.nextScene);
        }, 100);
    }
    
    showChoices(choices) {
        this.elements.choicesContainer.innerHTML = '';
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.innerHTML = choice.text;
            
            if (index < 9) {
                const keyBadge = document.createElement('span');
                keyBadge.className = 'key-badge';
                keyBadge.textContent = index + 1;
                keyBadge.style.cssText = `
                    display: inline-block;
                    width: 20px;
                    height: 20px;
                    background: rgba(0, 210, 255, 0.3);
                    border: 1px solid #00d2ff;
                    border-radius: 4px;
                    text-align: center;
                    line-height: 20px;
                    font-size: 12px;
                    margin-right: 8px;
                    color: #00d2ff;
                `;
                button.prepend(keyBadge);
            }
            
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                button.style.transform = 'scale(0.95)';
                button.style.backgroundColor = 'rgba(0, 210, 255, 0.3)';
                
                setTimeout(() => {
                    this.elements.choicesContainer.classList.remove('active');
                    if (choice.emotion) {
                        this.changeCharacterEmotion('nova', choice.emotion);
                    }
                    setTimeout(() => {
                        this.loadSceneById(choice.nextScene);
                    }, 300);
                }, 300);
            });
            
            this.elements.choicesContainer.appendChild(button);
        });
        
        const choiceButtons = this.elements.choicesContainer.querySelectorAll('.choice-btn');
        choiceButtons.forEach((btn, i) => {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(20px)';
            setTimeout(() => {
                btn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, i * 100);
        });
        
        setTimeout(() => {
            this.showKeyHints();
        }, 500);
    }
    
    addToHistory(speaker, text) {
        this.dialogHistory.push({
            speaker: speaker,
            text: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        if (this.elements.dialogLog && !this.elements.dialogLog.classList.contains('hidden')) {
            this.updateLogDisplay();
        }
    }
    
    updateLogDisplay() {
        if (!this.elements.logContent) return;
        this.elements.logContent.innerHTML = '';
        this.dialogHistory.forEach((entry) => {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.innerHTML = `
                <div style="display:flex;justify-content:space-between;margin-bottom:5px;">
                    <strong style="color:${entry.speaker === 'Nova' ? '#00d2ff' : '#ffd700'}">${entry.speaker}</strong>
                    <span style="color:rgba(255,255,255,0.4);font-size:0.7rem;">${entry.timestamp}</span>
                </div>
                <div style="color:white;font-size:0.9rem;">${entry.text}</div>
            `;
            this.elements.logContent.appendChild(logEntry);
        });
        this.elements.logContent.scrollTop = this.elements.logContent.scrollHeight;
    }
    
    toggleDialogLog() {
        if (!this.elements.dialogLog) return;
        const isHidden = this.elements.dialogLog.classList.contains('hidden');
        if (isHidden) {
            this.elements.dialogLog.classList.remove('hidden');
            this.updateLogDisplay();
            document.body.style.overflow = 'hidden';
        } else {
            this.elements.dialogLog.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
    
    showClickHint() {
        const oldHint = document.querySelector('.clickable-hint');
        if (oldHint) oldHint.remove();
        const hint = document.createElement('div');
        hint.className = 'clickable-hint';
        hint.textContent = 'Кликните или нажмите Пробел для продолжения';
        hint.style.opacity = '0';
        this.elements.dialogText.parentElement.appendChild(hint);
        setTimeout(() => {
            hint.style.transition = 'opacity 0.5s ease';
            hint.style.opacity = '0.7';
        }, 100);
    }
    
    showClickAnimation(x, y) {
        const indicator = document.createElement('div');
        indicator.className = 'click-indicator';
        indicator.style.left = `${x - 30}px`;
        indicator.style.top = `${y - 30}px`;
        document.body.appendChild(indicator);
        setTimeout(() => indicator.classList.add('active'), 10);
        setTimeout(() => indicator.remove(), 500);
    }
    
    showKeyHints() {
        const choiceButtons = this.elements.choicesContainer.querySelectorAll('.choice-btn');
        if (choiceButtons.length > 0) {
            const keyHint = document.createElement('div');
            keyHint.className = 'keyboard-hint';
            let hintText = '⌨️ Клавиши: ';
            for (let i = 0; i < Math.min(choiceButtons.length, 9); i++) {
                hintText += `${i+1} `;
            }
            hintText += '- для выбора';
            keyHint.textContent = hintText;
            keyHint.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: rgba(0, 0, 0, 0.7);
                color: #00d2ff;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 0.9rem;
                font-family: 'Ubuntu', monospace;
                border: 1px solid #00d2ff;
                z-index: 90;
                backdrop-filter: blur(5px);
                animation: slideIn 0.5s ease;
                pointer-events: none;
            `;
            document.body.appendChild(keyHint);
            setTimeout(() => {
                if (keyHint.parentNode) {
                    keyHint.style.opacity = '0';
                    keyHint.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => keyHint.remove(), 500);
                }
            }, 5000);
        }
    }
    
    showInitialAnimations() {
        const dialogWindow = document.querySelector('.dialog-window');
        if (dialogWindow) {
            dialogWindow.style.transform = 'translateY(100%)';
            setTimeout(() => {
                dialogWindow.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                dialogWindow.style.transform = 'translateY(0)';
            }, 500);
        }
    }
    
    addAnimationsStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .text-appear { animation: text-appear 0.4s ease-out; }
            .typing-complete { animation: typing-complete 0.3s ease-out; }
            .clickable-hint { position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); color: rgba(0,210,255,0.7); font-size: 0.8rem; animation: pulse-gentle 2s infinite; white-space: nowrap; }
            @keyframes text-appear { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
            @keyframes typing-complete { 0% { filter: brightness(1.2); } 100% { filter: brightness(1); } }
            @keyframes pulse-gentle { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        `;
        document.head.appendChild(style);
    }
    
    addChoiceStyles() {
        const style = document.createElement('style');
        style.id = 'choice-styles';
        style.textContent = `
            #choices.active::before { content: 'Выберите вариант (1-6)'; position: absolute; top: -40px; left: 50%; transform: translateX(-50%); color: rgba(255,255,255,0.8); font-size: 0.85rem; white-space: nowrap; background: rgba(0,0,0,0.6); padding: 6px 16px; border-radius: 30px; backdrop-filter: blur(5px); border: 1px solid rgba(0,210,255,0.3); }
            .choice-btn { position: relative; padding-left: 40px !important; font-size: 1rem; display: flex; align-items: center; }
            .choice-btn:focus-visible { outline: 3px solid #00d2ff; outline-offset: 2px; transform: scale(1.02); }
            .choice-btn:hover .key-badge { background: rgba(0,210,255,0.5); transform: scale(1.1); }
            .click-indicator { position: absolute; width: 60px; height: 60px; border-radius: 50%; background: rgba(0,210,255,0.3); border: 2px solid rgba(0,210,255,0.6); transform: scale(0); transition: transform 0.3s ease, opacity 0.3s ease; pointer-events: none; z-index: 1000; }
            .click-indicator.active { transform: scale(2); opacity: 0; }
        `;
        document.head.appendChild(style);
    }
    
    addLogStyles() {
        const style = document.createElement('style');
        style.id = 'log-styles';
        style.textContent = `
            #dialog-log { position: fixed; top: 0; right: -500px; width: 450px; height: 100vh; background: rgba(10,10,25,0.98); backdrop-filter: blur(15px); border-left: 3px solid #00d2ff; transition: right 0.4s cubic-bezier(0.4,0,0.2,1); z-index: 10000; display: flex; flex-direction: column; color: white; }
            #dialog-log:not(.hidden) { right: 0; }
            #dialog-log.hidden { right: -500px; }
            .log-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 25px; background: linear-gradient(90deg, #00d2ff 0%, #3a7bd5 100%); }
            .log-header h3 { margin: 0; font-size: 1.5rem; color: white; }
            #close-log { background: rgba(255,255,255,0.2); border: none; color: white; font-size: 2rem; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; transition: all 0.3s ease; }
            #close-log:hover { background: rgba(255,255,255,0.3); transform: rotate(90deg); }
            #log-content { flex: 1; overflow-y: auto; padding: 20px; scrollbar-width: thin; }
            #log-content::-webkit-scrollbar { width: 6px; }
            #log-content::-webkit-scrollbar-track { background: rgba(255,255,255,0.1); }
            #log-content::-webkit-scrollbar-thumb { background: #00d2ff; border-radius: 3px; }
            @media (max-width: 768px) { #dialog-log { width: 100%; right: -100%; } #dialog-log:not(.hidden) { right: 0; } }
        `;
        document.head.appendChild(style);
    }
    
    setupEventListeners() {
        document.addEventListener('click', (e) => {
            const hasActiveChoices = this.elements.choicesContainer.classList.contains('active') && this.elements.choicesContainer.children.length > 0;
            if (hasActiveChoices) {
                if (e.target.closest('.choice-btn')) return;
                if (e.target.closest('#choices')) return;
                this.showChoiceHint();
                return;
            }
            if (e.target.closest('.dialog-controls') || e.target.closest('.menu-btn')) return;
            if (!this.elements.pauseMenu.classList.contains('hidden') || !this.elements.dialogLog.classList.contains('hidden')) return;
            this.showClickAnimation(e.clientX, e.clientY);
            this.nextDialog();
        });
        
        if (this.elements.logBtn) {
            this.elements.logBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDialogLog();
            });
        }
        if (this.elements.closeLog) {
            this.elements.closeLog.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDialogLog();
            });
        }
        
        this.setupSkipFunctionality();
        
        this.elements.menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePauseMenu();
        });
        this.elements.continueBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePauseMenu();
        });
        this.elements.mainmenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.location.href = 'menu.html';
        });
        this.elements.restartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm('Начать заново?')) {
                this.currentSceneId = null;
                this.currentSceneIndex = 0;
                this.currentDialogIndex = 0;
                this.dialogHistory = [];
                this.elements.logContent.innerHTML = '';
                this.loadSceneById('final_start');
                this.togglePauseMenu();
            }
        });
        
        this.elements.autoBtn.addEventListener('click', () => {
            this.autoMode = !this.autoMode;
            this.elements.autoBtn.classList.toggle('active', this.autoMode);
            if (this.autoMode && !this.isTyping) {
                setTimeout(() => this.nextDialog(), 1500);
            }
        });
        
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }
    
    handleKeyPress(e) {
        const hasActiveChoices = this.elements.choicesContainer.classList.contains('active') && this.elements.choicesContainer.children.length > 0;
        if (hasActiveChoices) {
            if (e.key >= '1' && e.key <= '9') {
                e.preventDefault();
                this.selectChoiceByIndex(parseInt(e.key) - 1);
                return;
            }
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Space') {
                e.preventDefault();
                return;
            }
        }
        if (!this.elements.pauseMenu.classList.contains('hidden') || !this.elements.dialogLog.classList.contains('hidden')) return;
        switch(e.key) {
            case 'Enter': case ' ': case 'Space': case 'ArrowRight':
                e.preventDefault();
                if (hasActiveChoices) return;
                this.nextDialog();
                break;
            case 'Escape':
                e.preventDefault();
                this.togglePauseMenu();
                break;
        }
    }
    
    selectChoiceByIndex(index) {
        const choiceButtons = this.elements.choicesContainer.querySelectorAll('.choice-btn');
        if (index >= 0 && index < choiceButtons.length) {
            const button = choiceButtons[index];
            button.style.transform = 'scale(0.95)';
            button.style.backgroundColor = 'rgba(0,210,255,0.3)';
            setTimeout(() => button.click(), 150);
        }
    }
    
    showChoiceHint() {
        const hint = document.createElement('div');
        hint.className = 'choice-hint';
        hint.textContent = '⚠️ Сначала сделайте выбор';
        hint.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255,100,100,0.95);
            color: white;
            padding: 12px 24px;
            border-radius: 40px;
            font-size: 1rem;
            font-weight: bold;
            z-index: 10000;
            pointer-events: none;
            animation: hintFade 2s ease forwards;
        `;
        document.body.appendChild(hint);
        setTimeout(() => hint.remove(), 2000);
    }
    
    togglePauseMenu() {
        const isHidden = this.elements.pauseMenu.classList.contains('hidden');
        if (isHidden) {
            this.elements.pauseMenu.classList.remove('hidden');
            this.elements.pauseMenu.style.display = 'flex';
            this.elements.pauseMenu.style.opacity = '0';
            setTimeout(() => {
                this.elements.pauseMenu.style.transition = 'opacity 0.3s ease';
                this.elements.pauseMenu.style.opacity = '1';
            }, 10);
        } else {
            this.elements.pauseMenu.style.opacity = '0';
            setTimeout(() => {
                this.elements.pauseMenu.classList.add('hidden');
                this.elements.pauseMenu.style.display = 'none';
            }, 300);
        }
    }
    
    setupSkipFunctionality() {
        const skipBtn = this.elements.skipBtn;
        skipBtn.replaceWith(skipBtn.cloneNode(true));
        this.elements.skipBtn = document.getElementById('skip-btn');
        
        this.elements.skipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (this.skipMode) {
                this.disableSkipMode();
                return;
            }
            this.showSkipConfirm();
        });
        
        if (this.elements.skipYes) {
            this.elements.skipYes.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.confirmSkip();
            });
        }
        if (this.elements.skipNo) {
            this.elements.skipNo.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.hideSkipConfirm();
            });
        }
        if (this.elements.skipConfirm) {
            this.elements.skipConfirm.addEventListener('click', (e) => {
                if (e.target === this.elements.skipConfirm) {
                    this.hideSkipConfirm();
                }
            });
        }
    }
    
    showSkipConfirm() {
        this.skipConfirmShown = true;
        this.elements.skipConfirm.classList.remove('hidden');
        setTimeout(() => {
            this.elements.skipConfirm.classList.add('active');
        }, 10);
        document.body.style.overflow = 'hidden';
        if (this.autoMode) {
            this.autoMode = false;
            this.elements.autoBtn.classList.remove('active');
        }
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
            this.typingInterval = null;
        }
    }
    
    hideSkipConfirm() {
        this.skipConfirmShown = false;
        this.elements.skipConfirm.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            this.elements.skipConfirm.classList.add('hidden');
        }, 300);
    }
    
    confirmSkip() {
        this.hideSkipConfirm();
        this.enableSkipMode();
        this.skipToEnd();
    }
    
    enableSkipMode() {
        this.skipMode = true;
        this.elements.skipBtn.classList.add('active');
        this.stopCurrentAnimation();
        const scene = this.story[this.currentSceneIndex];
        if (scene && scene.dialogs && scene.dialogs[this.currentDialogIndex]) {
            this.showTextInstantly(scene.dialogs[this.currentDialogIndex].text);
        }
    }
    
    disableSkipMode() {
        this.skipMode = false;
        this.elements.skipBtn.classList.remove('active');
        if (this.elements.skipProgress) {
            this.elements.skipProgress.style.width = '0%';
        }
    }
    
    skipToEnd() {
        const container = document.querySelector('.novel-container');
        if (container) {
            container.style.transition = 'opacity 0.5s ease';
            container.style.opacity = '0';
        }
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 500);
    }
    
    preloadImages() {
        const imageUrls = [];
        Object.values(this.images.backgrounds).forEach(url => imageUrls.push(url));
        Object.values(this.images.characters).forEach(character => {
            Object.values(character).forEach(url => imageUrls.push(url));
        });
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }
}