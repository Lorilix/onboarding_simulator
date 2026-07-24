window.addEventListener('load', () => {
    console.log('☕ ЗАГРУЗКА ПЕРЕРЫВА');
    
    try {
        const between = new BetweenBlocks();
        window.between = between;
        console.log('✅ Перерыв успешно запущен!');
    } catch (error) {
        console.error('❌ Ошибка запуска:', error);
    }
});

class BetweenBlocks {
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
        // Загружаем отношения из localStorage
        this.loadProgress();
        
        // Находим DOM элементы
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
            settingsBtn: document.getElementById('settings-btn'),
            skipConfirm: document.getElementById('skip-confirm'),
            skipYes: document.getElementById('skip-yes'),
            skipNo: document.getElementById('skip-no'),
            skipProgress: document.getElementById('skip-progress')
        };
        
        // Загрузка изображений
        this.images = {
            backgrounds: {
                cafe: 'assets/backgrounds/cafe.webp',
                office: 'assets/backgrounds/office.webp'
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
        
        // Создаём сценарий перерыва
        this.story = this.createStory();
        
        // Инициализация
        this.init();
    }
    
    loadProgress() {
        const saved = localStorage.getItem('neocode_save');
        if (!saved) {
            console.log('📀 Сохранений не найдено');
            this.relations = {};
            return;
        }
        
        try {
            const saveData = JSON.parse(saved);
            this.relations = saveData.relations;
            console.log('📀 Отношения загружены', this.relations);
        } catch (e) {
            console.error('❌ Ошибка загрузки:', e);
        }
    }
    
    saveProgress() {
        // Обновляем только время последнего сохранения
        const saved = localStorage.getItem('neocode_save');
        if (saved) {
            const saveData = JSON.parse(saved);
            saveData.lastBlock = 'between_1';
            saveData.timestamp = Date.now();
            localStorage.setItem('neocode_save', JSON.stringify(saveData));
            console.log('💾 Прогресс обновлён');
        }
    }
    
    init() {
        console.log('☕ Перерыв инициализирован');
        this.addAnimationsStyles();
        this.addChoiceStyles();
        this.addLogStyles();
        this.preloadImages();
        this.loadSceneById('break_start');
        this.setupEventListeners();
        this.setupSkipFunctionality();
        this.showInitialAnimations();
    }
    
    // ==================== СОЗДАНИЕ ИСТОРИИ ====================
    
    createStory() {
        return [
            // === НАЧАЛО ПЕРЕРЫВА ===
            {
                id: 'break_start',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: '☕ Отличная работа! Ты успешно прошёл блок "Карта связей"!',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'У нас есть небольшой перерыв, пока готовится следующий модуль. Может, хочешь узнать коллег поближе?',
                        emotion: 'thinking',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Кстати, я тут заметила одно кафе в соседнем здании. У них отличный кофе и уютно. Может, заглянем?',
                        emotion: 'smile',
                        choices: [
                            {
                                text: '☕ Давай, отличная идея!',
                                nextScene: 'cafe_intro',
                                emotion: 'smile'
                            },
                            {
                                text: 'Может, просто в офисе поболтаем?',
                                nextScene: 'break_choice',
                                emotion: 'normal'
                            }
                        ]
                    }
                ]
            },
            
            // === КАФЕ ===
            {
                id: 'cafe_intro',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Уютно тут, правда? Я иногда прихожу сюда, когда хочу отвлечься от рабочих задач.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'А ты можешь пить кофе?',
                                nextScene: 'nova_coffee',
                                emotion: 'surprise'
                            },
                            {
                                text: 'Расскажи о себе',
                                nextScene: 'nova_about',
                                emotion: 'thinking'
                            },
                            {
                                text: 'Давай выберем столик',
                                nextScene: 'break_choice',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_coffee',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Ха-ха, нет, я же цифровой проводник! Но могу составить компанию и поболтать. А кофе пусть пьют люди.',
                        emotion: 'laugh',
                        choices: [
                            {
                                text: 'А что ты любишь делать?',
                                nextScene: 'nova_hobbies',
                                emotion: 'thinking'
                            },
                            {
                                text: 'Тогда просто поболтаем',
                                nextScene: 'break_choice',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_hobbies',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Моё любимое занятие — наблюдать за людьми и помогать им. Знаешь, я иногда читаю новости, смотрю фильмы. Всё, чтобы лучше понимать людей.',
                        emotion: 'normal',
                        choices: [
                            {
                                text: 'Это очень мило',
                                nextScene: 'break_choice',
                                emotion: 'smile'
                            },
                            {
                                text: 'А какой фильм последний смотрела?',
                                nextScene: 'nova_movie',
                                emotion: 'thinking'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_movie',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Недавно пересматривала "Матрицу". Знаешь, там есть что-то родное... Но в реальности всё не так драматично.',
                        emotion: 'laugh',
                        choices: [
                            {
                                text: 'Классика!',
                                nextScene: 'break_choice',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_about',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Я — цифровой проводник. Меня создали, чтобы помогать новичкам адаптироваться. Но знаешь... иногда мне кажется, что я начинаю чувствовать. Например, я радуюсь, когда у тебя всё получается, и грущу, когда ты ошибаешься.',
                        emotion: 'thinking',
                        choices: [
                            {
                                text: 'Это удивительно!',
                                nextScene: 'break_choice',
                                emotion: 'surprise'
                            },
                            {
                                text: 'А какие у тебя планы на будущее?',
                                nextScene: 'nova_future',
                                emotion: 'thinking'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_future',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Хочу стать лучше. Учиться, развиваться. Может быть, когда-нибудь меня признают полноценным сотрудником. Но это пока мечты.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'У тебя всё получится!',
                                nextScene: 'break_choice',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            // === ВЫБОР ПЕРСОНАЖА ===
            {
                id: 'break_choice',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'С кем хочешь поболтать?',
                        emotion: 'smile',
                        choices: [
                            {
                                text: '👨‍💼 Поговорить с Максимом',
                                nextScene: 'talk_timlid',
                                emotion: 'smile'
                            },
                            {
                                text: '👩‍💼 Поговорить с Софией',
                                nextScene: 'talk_hr',
                                emotion: 'smile'
                            },
                            {
                                text: '👨‍🔧 Поговорить с Лёшей',
                                nextScene: 'talk_sysadmin',
                                emotion: 'smile'
                            },
                            {
                                text: '👩‍💻 Поговорить с Катей',
                                nextScene: 'talk_senior_dev',
                                emotion: 'smile'
                            },
                            {
                                text: '💬 Задать вопрос Новой',
                                nextScene: 'talk_nova_start',
                                emotion: 'thinking'
                            },
                            {
                                text: '➡ Пропустить → следующий блок',
                                nextScene: 'go_to_next_block',
                                emotion: 'normal'
                            }
                        ]
                    }
                ]
            },
            
            // === РАЗГОВОР С НОВОЙ ===
            {
                id: 'talk_nova_start',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'О чём хочешь спросить?',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Как ты себя чувствуешь?',
                                nextScene: 'nova_feelings',
                                emotion: 'compassion'
                            },
                            {
                                text: 'Что посоветуешь, если с кем-то сложные отношения?',
                                nextScene: 'nova_advice',
                                emotion: 'thinking'
                            },
                            {
                                text: 'Расскажи о себе ещё',
                                nextScene: 'nova_more',
                                emotion: 'smile'
                            },
                            {
                                text: 'Я заметил, что Максим и Катя чем-то похожи...',
                                nextScene: 'nova_secret_hint',
                                emotion: 'thinking'
                            },
                            {
                                text: 'Пока, Нова',
                                nextScene: 'break_choice',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_feelings',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Я чувствую... себя хорошо, когда вижу, что ты прогрессируешь. А если ты грустишь, мне тоже немного грустно. Это странно для ИИ, правда?',
                        emotion: 'compassion',
                        choices: [
                            {
                                text: 'Спасибо, Нова',
                                nextScene: 'talk_nova_start',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_advice',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: this.getNovaAdvice(),
                        emotion: 'thinking',
                        choices: [
                            {
                                text: 'Понятно, спасибо',
                                nextScene: 'talk_nova_start',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_more',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Я люблю узнавать новое. Каждый день я анализирую тысячи статей, новостей, чтобы быть полезной. А ещё я обожаю, когда люди улыбаются. Это моя главная награда.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Ты удивительная',
                                nextScene: 'talk_nova_start',
                                emotion: 'smile'
                            }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_secret_hint',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: this.getSecretHint(),
                        emotion: 'thinking',
                        choices: [
                            {
                                text: 'Хм, интересно...',
                                nextScene: 'talk_nova_start',
                                emotion: 'thinking'
                            }
                        ]
                    }
                ]
            },
            
            // === РАЗГОВОР С МАКСИМОМ ===
            {
                id: 'talk_timlid',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidDialog(),
                        emotion: this.getTimlidEmotion(),
                        choices: this.getTimlidChoices()
                    }
                ]
            },
            
            {
                id: 'timlid_process',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidProcessText(),
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_timlid', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_career',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidCareerText(),
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_timlid', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_advice',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidAdviceText(),
                        emotion: 'thinking',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_timlid', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_life',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidLifeText(),
                        emotion: 'smile',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_timlid', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_mentor',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidMentorText(),
                        emotion: 'approving',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_timlid', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === РАЗГОВОР С СОФИЕЙ ===
            {
                id: 'talk_hr',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrDialog(),
                        emotion: this.getHrEmotion(),
                        choices: this.getHrChoices()
                    }
                ]
            },
            
            {
                id: 'hr_work',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrWorkText(),
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_hobby',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrHobbyText(),
                        emotion: 'thinking',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_cats',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrCatsText(),
                        emotion: 'happy',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_worries',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrWorriesText(),
                        emotion: 'concerned',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_compliment',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrComplimentText(),
                        emotion: 'happy',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === РАЗГОВОР С ЛЁШЕЙ ===
            {
                id: 'talk_sysadmin',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: this.getSysadminDialog(),
                        emotion: this.getSysadminEmotion(),
                        choices: this.getSysadminChoices()
                    }
                ]
            },
            
            {
                id: 'sysadmin_work',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: this.getSysadminWorkText(),
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_sysadmin', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_games',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: this.getSysadminGamesText(),
                        emotion: 'smile',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_sysadmin', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_hardware',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: this.getSysadminHardwareText(),
                        emotion: 'excited',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_sysadmin', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_play_together',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: this.getSysadminPlayTogetherText(),
                        emotion: 'smile',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_sysadmin', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === РАЗГОВОР С КАТЕЙ ===
            {
                id: 'talk_senior_dev',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: this.getSeniorDevDialog(),
                        emotion: this.getSeniorDevEmotion(),
                        choices: this.getSeniorDevChoices()
                    }
                ]
            },
            
            {
                id: 'senior_dev_work',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: this.getSeniorDevWorkText(),
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_senior_dev', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_path',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: this.getSeniorDevPathText(),
                        emotion: 'thinking',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_senior_dev', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_advice',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: this.getSeniorDevAdviceText(),
                        emotion: 'smile',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_senior_dev', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_compliment',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: this.getSeniorDevComplimentText(),
                        emotion: 'smile',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_senior_dev', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === ВОЗВРАТ К ВЫБОРУ ===
            {
                id: 'back_to_choice',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Хочешь поговорить ещё с кем-то или продолжим?',
                        emotion: 'smile',
                        choices: [
                            { text: '👨‍💼 Поговорить с Максимом', nextScene: 'talk_timlid', emotion: 'smile' },
                            { text: '👩‍💼 Поговорить с Софией', nextScene: 'talk_hr', emotion: 'smile' },
                            { text: '👨‍🔧 Поговорить с Лёшей', nextScene: 'talk_sysadmin', emotion: 'smile' },
                            { text: '👩‍💻 Поговорить с Катей', nextScene: 'talk_senior_dev', emotion: 'smile' },
                            { text: '💬 Задать вопрос Новой', nextScene: 'talk_nova_start', emotion: 'thinking' },
                            { text: '➡ Продолжить обучение', nextScene: 'go_to_next_block', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === ПЕРЕХОД К СЛЕДУЮЩЕМУ БЛОКУ ===
            {
                id: 'go_to_next_block',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Отлично! Тогда продолжим наше обучение. Переходим к следующему блоку!',
                        emotion: 'smile',
                        choices: [
                            { text: '➡ Перейти к блоку 2', nextScene: 'start_next_block', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'start_next_block',
    background: 'office',
    characters: ['nova'],
  
   onLoad: () => {
        this.saveProgress();
        
        // Ждём, пока текст дочитается (примерно 2 секунды для такого текста)
        setTimeout(() => {
            // Плавное исчезновение
            document.body.style.transition = 'opacity 0.8s ease';
            document.body.style.opacity = '0';
            
            // Переход после исчезновения
            setTimeout(() => {
                window.location.href = 'novel-block2.html';
            }, 800);
        }, 2000);
                }
            }
        ];
    }
    
    // === ДИАЛОГИ МАКСИМА ===
    
getTimlidDialog() {
    const value = this.relations?.timlid?.value || 0;
    const name = 'Максим';
    
    if (value >= 40) {
        return `(улыбается) Рад тебя видеть! Ты отлично справляешься. Вижу потенциал. Если хочешь — могу быть твоим ментором.`;
    } else if (value >= 25) {
        return `Привет! Хорошо работаешь. Продолжай в том же духе.`;
    } else if (value >= 10) {
        return `Здравствуй. Как успехи? Есть вопросы по задачам?`;
    } else if (value >= 0) {
        return `(сухо) Привет. Чем могу помочь?`;
    } else {
        return `(проходит мимо, даже не глядя в твою сторону) Занят.`;
    }
}

getTimlidEmotion() {
    const value = this.relations?.timlid?.value || 0;
    if (value >= 40) return 'smile';
    if (value >= 25) return 'approving';
    if (value >= 10) return 'normal';
    if (value >= 0) return 'normal';
    return 'angry';
}

getTimlidChoices() {
    const value = this.relations?.timlid?.value || 0;
    const choices = [
        { text: 'Спросить про рабочие процессы', nextScene: 'timlid_process', emotion: 'normal' },
        { text: 'Попрощаться', nextScene: 'back_to_choice', emotion: 'normal' }
    ];
    
    if (value >= 25) {
        choices.splice(1, 0, {
            text: 'Спросить про карьерный рост',
            nextScene: 'timlid_career',
            emotion: 'thinking'
        });
    }
    
    if (value >= 40 && value >= 40) {
        choices.splice(1, 0, {
            text: 'Спросить про менторство',
            nextScene: 'timlid_mentor',
            emotion: 'excited'
        });
    }
    
    return choices;
}
getTimlidProcessText() {
    const value = this.relations?.timlid?.value || 0;
    if (value >= 0) {
        return 'У нас гибкая методология. Главное — чёткое планирование и коммуникация. Если есть вопросы — спрашивай сразу, не копи проблемы.';
    }
    return 'Это не твоего ума дело.';
}

getTimlidLifeText() {
    const value = this.relations?.timlid?.value || 0;
    if (value >= 40) {
        return 'В свободное время стараюсь отдыхать с семьёй. Работа — это важно, но семья важнее. У тебя есть кто-то?';
    } else if (value >= 25) {
        return 'Стараюсь высыпаться и проводить время с близкими. Работа не должна съедать всю жизнь.';
    }
    return 'Не хочу говорить о личном.';
}

getTimlidAdviceText() {
    const value = this.relations?.timlid?.value || 0;
    if (value >= 35) {
        return 'Не бойся ошибаться. Ошибки — это опыт. Главное — анализируй их и не повторяй. И всегда спрашивай, если что-то непонятно.';
    } else if (value >= 25) {
        return 'Спрашивай, когда не знаешь. Лучше спросить, чем сделать неправильно.';
    }
    return 'У меня нет совета для тебя.';
}

// Дополнительные методы с учётом порогов
getTimlidCareerText() {
    const value = this.relations?.timlid?.value || 0;
    if (value >= 35) {
        return 'Карьерный рост зависит от тебя. Я начинал с разработчика, потом стал тимлидом. Главное — не бояться ответственности и учиться на ошибках.';
    } else if (value >= 25) {
        return 'Работай хорошо — заметят. Плохо — тоже. Выбор за тобой.';
    }
    return 'Это не ко мне.';
}

getTimlidMentorText() {
    const value = this.relations?.timlid?.value || 0;
    if (value >= 45) {
        return 'Хорошо. Я буду твоим ментором. Приходи, когда нужен совет. Только не злоупотребляй.';
    } else if (value >= 40) {
        return 'Я подумаю. Покажи себя в следующих блоках, и тогда решим.';
    }
    return 'Не сейчас.';
}
    
    // === ДИАЛОГИ СОФИИ ===
    
    getHrDialog() {
    const value = this.relations?.hr?.value || 0;
    const name = 'София';
    
    if (value >= 40) {
        return `(сияет) Ой, как я рада тебя видеть! Ты такой молодец! Держи печеньку, ты её заслужил!`;
    } else if (value >= 25) {
        return `Привет! Как настроение? Всё хорошо? Рада, что ты зашёл.`;
    } else if (value >= 10) {
        return `Здравствуй! Как дела? Работа продвигается?`;
    } else if (value >= 0) {
        return `(натянуто) Здравствуйте. Слушаю.`;
    } else {
        return `(отворачивается) Извини, я сейчас очень занята.`;
    }
}

getHrEmotion() {
    const value = this.relations?.hr?.value || 0;
    if (value >= 40) return 'happy';
    if (value >= 25) return 'smile';
    if (value >= 10) return 'normal';
    if (value >= 0) return 'normal';
    return 'upset';
}

getHrChoices() {
    const value = this.relations?.hr?.value || 0;
    const choices = [
        { text: 'Спросить про рабочие моменты', nextScene: 'hr_work', emotion: 'normal' },
        { text: 'Попрощаться', nextScene: 'back_to_choice', emotion: 'normal' }
    ];
    
    if (value >= 25) {
        choices.splice(1, 0, {
            text: 'Спросить про хобби',
            nextScene: 'hr_hobby',
            emotion: 'thinking'
        });
    }
    
    if (value >= 40) {
        choices.splice(1, 0, {
            text: 'Спросить про котиков',
            nextScene: 'hr_cats',
            emotion: 'excited'
        });
    }
    
    return choices;
}
getHrWorkText() {
    const value = this.relations?.hr?.value || 0;
    if (value >= 0) {
        return 'Рабочие вопросы? Слушаю внимательно. Если нужно помочь с документами или адаптацией — обращайся.';
    }
    return 'Я занята. Обратись позже.';
}

getHrHobbyText() {
    const value = this.relations?.hr?.value || 0;
    if (value >= 35) {
        return 'Я обожаю рисовать! Особенно котиков. Это успокаивает после рабочего дня. Хочешь, как-нибудь покажу свои работы?';
    } else if (value >= 25) {
        return 'Люблю рисовать. Это помогает расслабиться.';
    } else if (value >= 10) {
        return 'У меня есть хобби, но это личное.';
    }
    return 'Не хочу говорить.';
}

getHrWorriesText() {
    const value = this.relations?.hr?.value || 0;
    if (value >= 40) {
        return '(тихо) Иногда я переживаю, что недостаточно помогаю людям. Но потом вижу ваши улыбки — и всё становится хорошо. Спасибо, что ты есть.';
    } else if (value >= 25) {
        return 'Иногда я устаю. Но это нормально. Главное — не сдаваться.';
    }
    return 'Не хочу говорить об этом.';
}

getHrComplimentText() {
    const value = this.relations?.hr?.value || 0;
    if (value >= 45) {
        return '(краснеет) Ой, спасибо! Я стараюсь. Знаешь, я сама шью некоторые вещи. Это моя маленькая гордость. Хочешь, покажу?';
    } else if (value >= 25) {
        return 'Спасибо! Это приятно слышать.';
    }
    return 'Спасибо.';
}

// Секрет про котиков раскрывается только при 40+
getHrCatsText() {
    const value = this.relations?.hr?.value || 0;
    if (value >= 45) {
        return 'Ой, ты заметил! Да, это Маркиз и Соня. (достаёт телефон) Смотри, какой Маркиз важный! А Соня спит на моём ноутбуке... Хочешь, как-нибудь покажу ещё фото?';
    } else if (value >= 40) {
        return 'Да, у меня есть коты. Два пушистых хулигана. Они украшают мою жизнь.';
    } else {
        return 'У меня есть коты, но я не люблю много рассказывать.';
    }
}
    
    // === ДИАЛОГИ ЛЁШИ ===
    
   getSysadminDialog() {
    const value = this.relations?.sysadmin?.value || 0;
    const name = 'Лёша';
    
    if (value >= 40) {
        return `(улыбается) О, здорово! Ты норм. С тобой приятно работать. Если что сломается — сразу ко мне, без очереди пропущу.`;
    } else if (value >= 25) {
        return `Привет! Как железо? Всё работает? Ну и отлично.`;
    } else if (value >= 10) {
        return `(кивает) Здорово. Что случилось?`;
    } else if (value >= 0) {
        return `(сухо) Чего надо?`;
    } else {
        return `(отворачивается) Занят. Не до тебя.`;
    }
}

getSysadminEmotion() {
    const value = this.relations?.sysadmin?.value || 0;
    if (value >= 40) return 'smile';
    if (value >= 25) return 'normal';
    if (value >= 10) return 'normal';
    if (value >= 0) return 'annoyed';
    return 'annoyed';
}

getSysadminChoices() {
    const value = this.relations?.sysadmin?.value || 0;
    const choices = [
        { text: 'Спросить про работу', nextScene: 'sysadmin_work', emotion: 'normal' },
        { text: 'Попрощаться', nextScene: 'back_to_choice', emotion: 'normal' }
    ];
    
    if (value >= 25) {
        choices.splice(1, 0, {
            text: 'Спросить про игры',
            nextScene: 'sysadmin_games',
            emotion: 'thinking'
        });
    }
    
    if (value >= 40) {
        choices.splice(1, 0, {
            text: 'Спросить про железо',
            nextScene: 'sysadmin_hardware',
            emotion: 'thinking'
        });
    }
    
    return choices;
}
getSysadminWorkText() {
    const value = this.relations?.sysadmin?.value || 0;
    if (value >= 0) {
        return 'Техника, доступы, серверы. Если что-то сломалось — создавай заявку. Разберусь.';
    }
    return 'Это не к спеху.';
}

getSysadminHardwareText() {
    const value = this.relations?.sysadmin?.value || 0;
    if (value >= 40) {
        return 'Железо — моя страсть. Могу часами рассказывать про процессоры, видеокарты и охлаждение. Однажды собрал ПК из запчастей с распродажи — монстр за полцены!';
    } else if (value >= 25) {
        return 'Люблю железо. Собирать ПК — моё хобби.';
    } else if (value >= 10) {
        return 'Это сложно. Не для всех.';
    }
    return 'Не хочу говорить.';
}

getSysadminPlayTogetherText() {
    const value = this.relations?.sysadmin?.value || 0;
    if (value >= 40) {
        return 'Давай! Я научу. Можешь добавляться в мою команду. Только предупреди заранее, а то я часто в соло. И не опаздывай, а то начну без тебя.';
    } else if (value >= 25) {
        return 'Можно попробовать. Добавляйся в Steam. Мой ник — LёshA_Admin.';
    }
    return 'Не сейчас.';
}

// Секрет про игры раскрывается при 25+
getSysadminGamesText() {
    const value = this.relations?.sysadmin?.value || 0;
    if (value >= 40) {
        return 'О, ты тоже в игры рубишься? Я в основном в стратегии и симуляторы. Недавно прошёл новую киберпанк-игру — атмосфера огонь! Хочешь, как-нибудь зарубимся?';
    } else if (value >= 25) {
        return 'Люблю игры. Стратегии, симуляторы. Это отдых.';
    } else {
        return 'Играю иногда. Но это личное.';
    }
}
    
    // === ДИАЛОГИ КАТИ ===
    
   getSeniorDevDialog() {
    const value = this.relations?.senior_dev?.value || 0;
    const name = 'Катя';
    
    if (value >= 40) {
        return `(улыбается) Привет! Рада тебя видеть. Ты быстро растешь. Горжусь тобой!`;
    } else if (value >= 25) {
        return `Здравствуй! Как успехи в обучении? Всё понятно?`;
    } else if (value >= 10) {
        return `Привет. Есть вопросы по коду? Спрашивай.`;
    } else if (value >= 0) {
        return `(сухо) Здравствуйте. Слушаю.`;
    } else {
        return `(отворачивается) Я занята. Обратись позже.`;
    }
}

getSeniorDevEmotion() {
    const value = this.relations?.senior_dev?.value || 0;
    if (value >= 40) return 'excited';
    if (value >= 25) return 'smile';
    if (value >= 10) return 'normal';
    if (value >= 0) return 'normal';
    return 'disappointed';
}

getSeniorDevChoices() {
    const value = this.relations?.senior_dev?.value || 0;
    const choices = [
        { text: 'Спросить про работу', nextScene: 'senior_dev_work', emotion: 'normal' },
        { text: 'Попрощаться', nextScene: 'back_to_choice', emotion: 'normal' }
    ];
    
    if (value >= 25) {
        choices.splice(1, 0, {
            text: 'Спросить про путь до сеньора',
            nextScene: 'senior_dev_path',
            emotion: 'thinking'
        });
    }
    
    if (value >= 40) {
        choices.splice(1, 0, {
            text: 'Попросить совета по коду',
            nextScene: 'senior_dev_advice',
            emotion: 'thinking'
        });
    }
    
    return choices;
}
getSeniorDevWorkText() {
    const value = this.relations?.senior_dev?.value || 0;
    if (value >= 0) {
        return 'По коду и техническим вопросам — ко мне. Git конфликтует? Архитектура вызывает вопросы? Приходи, разберёмся.';
    }
    return 'Я не могу сейчас помочь.';
}

getSeniorDevAdviceText() {
    const value = this.relations?.senior_dev?.value || 0;
    if (value >= 35) {
        return 'Мой главный совет — будь любопытным. Читай, экспериментируй, не бойся нового. И всегда помни: код пишется для людей, не только для машин.';
    } else if (value >= 25) {
        return 'Учись и не бойся ошибаться.';
    }
    return 'У меня нет совета для тебя.';
}

getSeniorDevComplimentText() {
    const value = this.relations?.senior_dev?.value || 0;
    if (value >= 45) {
        return '(смущается) Спасибо... Я сама её делаю. Знаешь, это единственное, что я умею в beauty-сфере. А вообще... я рада, что ты это заметил. Может, как-нибудь сходим за кофе?';
    } else if (value >= 25) {
        return 'Спасибо! Это приятно слышать.';
    }
    return 'Спасибо.';
}
// Секрет про путь в IT раскрывается при 40+
getSeniorDevPathText() {
    const value = this.relations?.senior_dev?.value || 0;
    if (value >= 45) {
        return 'Мой путь? Я начинала с джуниора в маленькой компании, много училась сама, иногда ночами. Главный совет — не бойся задавать вопросы и читай код других. Это лучший способ расти.';
    } else if (value >= 40) {
        return 'Я прошла долгий путь. Много училась, ошибалась, но не сдавалась.';
    } else if (value >= 25) {
        return 'Это долгая история. Не сейчас.';
    }
    return 'Не хочу говорить.';
}
    // Нова
    getNovaAdvice() {
    const badRelations = [];
    if ((this.relations?.timlid?.value || 0) < 10) badRelations.push('Максимом');
    if ((this.relations?.hr?.value || 0) < 10) badRelations.push('Софией');
    if ((this.relations?.sysadmin?.value || 0) < 10) badRelations.push('Лёшей');
    if ((this.relations?.senior_dev?.value || 0) < 10) badRelations.push('Катей');
    
    if (badRelations.length === 0) {
        return 'У тебя отличные отношения со всеми! Продолжай в том же духе. Если будут трудности — я рядом.';
    }
    
    const list = badRelations.join(' и ');
    return `Я заметила, что у тебя сложности с ${list}. Попробуй больше общаться, спрашивать совета и уважать их мнение. Отношения строятся на доверии. Не сдавайся!`;
}

// Намёк на тайну (Катя и Максим) — только если отношения с обоими 35+
getSecretHint() {
    const maxValue = this.relations?.timlid?.value || 0;
    const katyaValue = this.relations?.senior_dev?.value || 0;
    
    if (maxValue >= 45 && katyaValue >= 45) {
        return 'Ты заметил? Да, они действительно чем-то похожи... Это их тайна. Может, спросишь у них самих, когда отношения станут ещё ближе? Думаю, они тебе доверят.';
    } else if (maxValue >= 35 && katyaValue >= 35) {
        return 'Хм, интересное наблюдение! Продолжай общаться с ними, возможно, ты узнаешь больше.';
    } else if (maxValue >= 20 || katyaValue >= 20) {
        return 'Они оба отличные специалисты. Но я не могу комментировать личные детали.';
    } else {
        return 'Ничего необычного не замечал? Просто коллеги.';
    }
}
    // ==================== УПРАВЛЕНИЕ СЦЕНАМИ ====================
    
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
        
        // Если это переход к игре
        if (sceneId === 'start_game') {
            setTimeout(() => {
                this.startGame();
            }, 500);
            return;
        }
        
        // Ищем сцену по id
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
        console.log(`📌 Вызываем onLoad для сцены "${scene.id}"`);
        scene.onLoad();
    }
        // Устанавливаем текущую сцену
        this.currentSceneId = sceneId;
        this.currentSceneIndex = index;
        this.currentDialogIndex = 0;
        
        console.log(`🎬 Загружаем сцену: "${scene.id}" (индекс: ${index})`);
        
        // Обновляем фон и персонажей
        this.updateBackground(scene.background);
        this.updateCharacters(scene.characters);
        
        // Показываем первый диалог через небольшую задержку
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
                bgElement.style.backgroundRepeat = 'no-repeat';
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
            const characterDiv = document.createElement('div');
            characterDiv.className = `character ${charId}`;
            characterDiv.id = `character-${charId}`;
            
            const img = document.createElement('img');
            img.className = 'character-sprite';
            img.alt = charId;
            
            const defaultEmotion = 'normal';
            if (this.images.characters[charId] && this.images.characters[charId][defaultEmotion]) {
                img.src = this.images.characters[charId][defaultEmotion];
            } else {
                img.style.width = '220px';
                img.style.height = '280px';
                img.style.backgroundColor = this.getCharacterColor(charId);
                img.style.borderRadius = '20px';
                img.style.display = 'flex';
                img.style.alignItems = 'center';
                img.style.justifyContent = 'center';
                img.style.color = 'white';
                img.style.fontSize = '3rem';
                img.textContent = '👤';
            }
            
            characterDiv.appendChild(img);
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
    
    // ==================== СИСТЕМА ДИАЛОГОВ ====================
    
    showCurrentDialog() {
        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];
        
        if (!dialog) {
            console.error('Диалог не найден');
            return;
        }
        
        // Останавливаем предыдущую анимацию
        this.stopCurrentAnimation();
        
        this.elements.speakerName.textContent = dialog.speaker;
        
        if (dialog.emotion && scene.characters.includes('nova')) {
            this.changeCharacterEmotion('nova', dialog.emotion);
        }
        
        this.addToHistory(dialog.speaker, dialog.text);
        
        this.elements.choicesContainer.classList.remove('active');
        this.elements.choicesContainer.innerHTML = '';
        
        if (dialog.choices && dialog.choices.length > 0) {
            this.showTextInstantly(dialog.text);
            
            // В режиме пропуска автоматически выбираем первый вариант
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
            this.typeText(dialog.text);
        }
    }
    
    autoSelectChoice(choice) {
        console.log(`🤖 Автовыбор: ${choice.text.substring(0, 30)}...`);
        
        // Обработка эмоции персонажа
        if (choice.emotion) {
            this.changeCharacterEmotion('nova', choice.emotion);
        }
        
        // Переход к следующей сцене
        setTimeout(() => {
            this.loadSceneById(choice.nextScene);
        }, 100);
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
        
        // Анимация появления текста
        this.elements.dialogText.classList.add('text-appear');
        
        let i = 0;
        const totalLength = text.length;
        
        const typeCharacter = () => {
            if (i < totalLength) {
                const char = text.charAt(i);
                this.elements.dialogText.innerHTML += char;
                i++;
            }
            
            if (i >= totalLength) {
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
    
    // ==================== ВАРИАНТЫ ВЫБОРА ====================
    
    showChoices(choices) {
        this.elements.choicesContainer.innerHTML = '';
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.innerHTML = choice.text;
            button.dataset.index = index;
            
            if (index < 9) {
                button.setAttribute('data-key', index + 1);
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
    
    addChoiceStyles() {
        const style = document.createElement('style');
        style.id = 'choice-styles';
        style.textContent = `
            #choices {
                pointer-events: auto;
                z-index: 100;
                position: relative;
            }
            
            #choices.active::before {
                content: 'Выберите вариант (Esc для отмены)';
                position: absolute;
                top: -40px;
                left: 50%;
                transform: translateX(-50%);
                color: rgba(255, 255, 255, 0.8);
                font-size: 0.85rem;
                white-space: nowrap;
                background: rgba(0, 0, 0, 0.6);
                padding: 6px 16px;
                border-radius: 30px;
                backdrop-filter: blur(5px);
                border: 1px solid rgba(0, 210, 255, 0.3);
                animation: pulse-subtle 2s infinite;
            }
            
            .choice-btn {
                position: relative;
                padding-left: 40px !important;
            }
            
            .choice-btn:focus-visible {
                outline: 3px solid #00d2ff;
                outline-offset: 2px;
                transform: scale(1.02);
            }
            
            .choice-btn:hover .key-badge {
                background: rgba(0, 210, 255, 0.5);
                transform: scale(1.1);
            }
            
            @keyframes pulse-subtle {
                0%, 100% { opacity: 0.7; }
                50% { opacity: 1; }
            }
            
            #skip-confirm {
                pointer-events: auto;
                z-index: 1000;
            }
            
            #skip-confirm.active {
                display: flex;
            }
            
            #skip-confirm.hidden {
                display: none;
            }
            
            .click-indicator {
                position: absolute;
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: rgba(0, 210, 255, 0.3);
                border: 2px solid rgba(0, 210, 255, 0.6);
                transform: scale(0);
                transition: transform 0.3s ease, opacity 0.3s ease;
                pointer-events: none;
                z-index: 1000;
            }
            
            .click-indicator.active {
                transform: scale(2);
                opacity: 0;
            }
        `;
        document.head.appendChild(style);
    }
    
    // ==================== УПРАВЛЕНИЕ ДИАЛОГОМ ====================
    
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
    // ==================== ПЕРСОНАЖИ И ЭМОЦИИ ====================
    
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
    
    // ==================== ЖУРНАЛ ДИАЛОГОВ ====================
    
    addToHistory(speaker, text) {
        const entry = {
            speaker: speaker,
            text: text,
            timestamp: new Date().toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit' 
            })
        };
        
        this.dialogHistory.push(entry);
        
        if (this.elements.dialogLog && !this.elements.dialogLog.classList.contains('hidden')) {
            this.updateLogDisplay();
        }
    }
    
    updateLogDisplay() {
        if (!this.elements.logContent) return;
        
        this.elements.logContent.innerHTML = '';
        
        if (this.dialogHistory.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'log-empty';
            emptyMessage.innerHTML = '📝 История диалогов пуста';
            emptyMessage.style.cssText = `
                text-align: center;
                color: rgba(255,255,255,0.5);
                padding: 50px 20px;
                font-style: italic;
            `;
            this.elements.logContent.appendChild(emptyMessage);
            return;
        }
        
        this.dialogHistory.forEach((entry) => {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.style.cssText = `
                margin-bottom: 15px;
                padding: 12px;
                background: rgba(255,255,255,0.05);
                border-radius: 8px;
                border-left: 3px solid ${entry.speaker === 'Рассказчик' ? '#ffd700' : '#00d2ff'};
                animation: logAppear 0.3s ease;
            `;
            
            logEntry.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                    <strong style="color: ${entry.speaker === 'Рассказчик' ? '#ffd700' : '#00d2ff'}; font-size: 1rem;">${entry.speaker}</strong>
                    <span style="color: rgba(255,255,255,0.4); font-size: 0.7rem; font-family: monospace;">${entry.timestamp}</span>
                </div>
                <div style="color: white; font-size: 0.9rem; line-height: 1.4; word-break: break-word;">${entry.text}</div>
            `;
            
            this.elements.logContent.appendChild(logEntry);
        });
        
        setTimeout(() => {
            this.elements.logContent.scrollTop = this.elements.logContent.scrollHeight;
        }, 100);
    }
    
    toggleDialogLog() {
        if (!this.elements.dialogLog) return;
        
        const isHidden = this.elements.dialogLog.classList.contains('hidden');
        
        if (isHidden) {
            this.elements.dialogLog.classList.remove('hidden');
            this.updateLogDisplay();
            document.body.style.overflow = 'hidden';
            console.log('📖 Журнал открыт');
        } else {
            this.elements.dialogLog.classList.add('hidden');
            document.body.style.overflow = '';
            console.log('📖 Журнал закрыт');
        }
    }
    
    clearHistory() {
        this.dialogHistory = [];
        if (this.elements.logContent) {
            this.elements.logContent.innerHTML = '';
        }
        console.log('🗑️ История диалогов очищена');
    }
    
    addLogStyles() {
        const style = document.createElement('style');
        style.id = 'log-styles';
        style.textContent = `
            #dialog-log {
                position: fixed;
                top: 0;
                right: -500px;
                width: 450px;
                height: 100vh;
                background: rgba(10, 10, 25, 0.98);
                backdrop-filter: blur(15px);
                border-left: 3px solid #00d2ff;
                box-shadow: -5px 0 30px rgba(0, 210, 255, 0.3);
                transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                z-index: 10000;
                display: flex;
                flex-direction: column;
                color: white;
            }
            
            #dialog-log:not(.hidden) {
                right: 0;
            }
            
            #dialog-log.hidden {
                right: -500px;
            }
            
            .log-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px 25px;
                background: linear-gradient(90deg, #00d2ff 0%, #3a7bd5 100%);
                border-bottom: 2px solid rgba(255,255,255,0.2);
            }
            
            .log-header h3 {
                margin: 0;
                font-size: 1.5rem;
                font-weight: bold;
                color: white;
                text-shadow: 0 2px 5px rgba(0,0,0,0.3);
            }
            
            #close-log {
                background: rgba(255,255,255,0.2);
                border: none;
                color: white;
                font-size: 2rem;
                line-height: 1;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
                border: 1px solid rgba(255,255,255,0.3);
            }
            
            #close-log:hover {
                background: rgba(255,255,255,0.3);
                transform: rotate(90deg);
            }
            
            #log-content {
                flex: 1;
                overflow-y: auto;
                padding: 20px;
                scrollbar-width: thin;
                scrollbar-color: #00d2ff rgba(255,255,255,0.1);
            }
            
            #log-content::-webkit-scrollbar {
                width: 6px;
            }
            
            #log-content::-webkit-scrollbar-track {
                background: rgba(255,255,255,0.1);
            }
            
            #log-content::-webkit-scrollbar-thumb {
                background: #00d2ff;
                border-radius: 3px;
            }
            
            @keyframes logAppear {
                from {
                    opacity: 0;
                    transform: translateX(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @media (max-width: 768px) {
                #dialog-log {
                    width: 100%;
                    right: -100%;
                }
                
                #dialog-log:not(.hidden) {
                    right: 0;
                }
                
                #dialog-log.hidden {
                    right: -100%;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // ==================== УПРАВЛЕНИЕ ИГРОЙ ====================
    
    startGame() {
        console.log('🎮 Начинаем игровую часть...');
        
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.8s ease';
        
        setTimeout(() => {
            window.location.href = 'novel-block2.html';
        }, 800);
    }
    
    // ==================== ОБРАБОТЧИКИ СОБЫТИЙ ====================
    
    setupEventListeners() {
        // Клик для продолжения
        document.addEventListener('click', (e) => {
            const hasActiveChoices = this.elements.choicesContainer.classList.contains('active') && 
                                    this.elements.choicesContainer.children.length > 0;
            
            if (hasActiveChoices) {
                if (e.target.closest('.choice-btn')) {
                    return;
                }
                
                if (e.target.closest('#choices')) {
                    return;
                }
                
                this.showChoiceHint();
                console.log('Клик вне области выбора - игнорируем');
                return;
            }
            
            if (e.target.closest('.dialog-controls') || 
                e.target.closest('.menu-btn') ||
                e.target.closest('#skip-confirm')) {
                return;
            }
            
            if (!this.elements.pauseMenu.classList.contains('hidden') ||
                !this.elements.dialogLog.classList.contains('hidden')) {
                return;
            }
            
            this.showClickAnimation(e.clientX, e.clientY);
            this.nextDialog();
        });
        
        // Кнопка журнала
        if (this.elements.logBtn) {
            this.elements.logBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDialogLog();
            });
        }
        
        // Кнопка закрытия журнала
        if (this.elements.closeLog) {
            this.elements.closeLog.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDialogLog();
            });
        }
        
        // Настройка функциональности пропуска
        this.setupSkipFunctionality();
        
        // Меню - кнопка ≡
        this.elements.menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePauseMenu();
        });
        
        // Продолжить игру из меню
        this.elements.continueBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePauseMenu();
        });
        
        // В главное меню
        this.elements.mainmenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.location.href = 'menu.html';
        });
        
        // Начать заново
        this.elements.restartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm('Начать игру заново?')) {
                this.currentSceneId = null;
                this.currentSceneIndex = 0;
                this.currentDialogIndex = 0;
                this.dialogHistory = [];
                this.elements.logContent.innerHTML = '';
                this.loadSceneById('break_start');
                this.togglePauseMenu();
            }
        });
        
        // Авторежим
        this.elements.autoBtn.addEventListener('click', () => {
            this.autoMode = !this.autoMode;
            this.elements.autoBtn.classList.toggle('active', this.autoMode);
            
            if (this.autoMode && !this.isTyping) {
                setTimeout(() => this.nextDialog(), 1500);
            }
        });
        
        // Клавиатура
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }
    
    handleKeyPress(e) {
        const hasActiveChoices = this.elements.choicesContainer.classList.contains('active') && 
                                this.elements.choicesContainer.children.length > 0;
        
        if (hasActiveChoices) {
            const continueKeys = ['Enter', ' ', 'Space', 'ArrowRight', 'PageDown'];
            
            if (continueKeys.includes(e.key) || e.key === ' ') {
                e.preventDefault();
                this.showChoiceHint();
                return;
            }
            
            if (e.key >= '1' && e.key <= '9') {
                e.preventDefault();
                const choiceIndex = parseInt(e.key) - 1;
                this.selectChoiceByIndex(choiceIndex);
                return;
            }
        }
        
        if (!this.elements.pauseMenu.classList.contains('hidden') || 
            !this.elements.dialogLog.classList.contains('hidden')) {
            return;
        }
        
        switch(e.key) {
            case 'Enter':
            case ' ':
            case 'Space':
            case 'ArrowRight':
            case 'PageDown':
                e.preventDefault();
                if (hasActiveChoices) return;
                this.showClickAnimation(window.innerWidth / 2, window.innerHeight / 2);
                this.nextDialog();
                break;
                
            case 'Escape':
                e.preventDefault();
                if (this.skipConfirmShown) {
                    this.hideSkipConfirm();
                } else if (!this.elements.pauseMenu.classList.contains('hidden')) {
                    this.elements.pauseMenu.classList.add('hidden');
                }
                break;
                
            case 'a':
            case 'A':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.elements.autoBtn.click();
                }
                break;
                
            case 's':
            case 'S':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.elements.skipBtn.click();
                }
                break;
                
            case 'l':
            case 'L':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.toggleDialogLog();
                }
                break;
        }
    }
    
    exportHistory() {
        const historyText = this.dialogHistory.map(entry => 
            `[${entry.timestamp}] ${entry.speaker}: ${entry.text}`
        ).join('\n\n');
        
        const blob = new Blob([historyText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dialog-history-${new Date().toISOString().slice(0,10)}.txt`;
        a.click();
        
        console.log('💾 История экспортирована');
    }
    
    // ==================== АНИМАЦИИ И ВИЗУАЛЬНЫЕ ЭФФЕКТЫ ====================
    
    selectChoiceByIndex(index) {
        const choiceButtons = this.elements.choicesContainer.querySelectorAll('.choice-btn');
        
        if (index >= 0 && index < choiceButtons.length) {
            console.log(`🔢 Выбор варианта ${index + 1} по клавише`);
            
            const button = choiceButtons[index];
            button.style.transform = 'scale(0.95)';
            button.style.backgroundColor = 'rgba(0, 210, 255, 0.3)';
            button.style.transition = 'all 0.2s ease';
            
            button.style.outline = '3px solid #00d2ff';
            button.style.outlineOffset = '2px';
            
            setTimeout(() => {
                button.click();
            }, 150);
            
            setTimeout(() => {
                button.style.outline = 'none';
            }, 500);
        } else {
            this.showChoiceHint(`Используйте клавиши 1-${choiceButtons.length} для выбора`);
        }
    }
    
    showChoiceHint(customMessage = null) {
        const oldHint = document.querySelector('.choice-hint');
        if (oldHint) oldHint.remove();
        
        const message = customMessage || '⚠️ Сначала сделайте выбор';
        
        const hint = document.createElement('div');
        hint.className = 'choice-hint';
        hint.textContent = message;
        
        hint.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 100, 100, 0.95);
            color: white;
            padding: 12px 24px;
            border-radius: 40px;
            font-size: 1rem;
            font-weight: bold;
            z-index: 10000;
            pointer-events: none;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            border: 2px solid rgba(255, 255, 255, 0.3);
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
            animation: hintFade 2s ease forwards;
        `;
        
        document.body.appendChild(hint);
        
        if (!document.querySelector('#hint-animation-style')) {
            const style = document.createElement('style');
            style.id = 'hint-animation-style';
            style.textContent = `
                @keyframes hintFade {
                    0% { opacity: 0; transform: translate(-50%, -30%); }
                    15% { opacity: 1; transform: translate(-50%, -50%); }
                    85% { opacity: 1; transform: translate(-50%, -50%); }
                    100% { opacity: 0; transform: translate(-50%, -70%); }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            if (hint.parentNode) {
                hint.remove();
            }
        }, 2000);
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
            
            const animStyle = document.createElement('style');
            animStyle.textContent = `
                @keyframes slideIn {
                    from { opacity: 0; transform: translateX(50px); }
                    to { opacity: 1; transform: translateX(0); }
                }
            `;
            document.head.appendChild(animStyle);
            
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
    
    showClickAnimation(x, y) {
        const indicator = document.createElement('div');
        indicator.className = 'click-indicator';
        indicator.style.left = `${x - 30}px`;
        indicator.style.top = `${y - 30}px`;
        
        document.body.appendChild(indicator);
        
        setTimeout(() => {
            indicator.classList.add('active');
            
            setTimeout(() => {
                indicator.remove();
            }, 500);
        }, 10);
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
    
    showInitialAnimations() {
        const dialogWindow = document.querySelector('.dialog-window');
        dialogWindow.style.transform = 'translateY(100%)';
        
        setTimeout(() => {
            dialogWindow.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            dialogWindow.style.transform = 'translateY(0)';
        }, 500);
    }
    
    addAnimationsStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .text-appear {
                animation: text-appear 0.4s ease-out;
            }
            
            .typing-complete {
                animation: typing-complete 0.3s ease-out;
            }
            
            .clickable-hint {
                position: absolute;
                bottom: -25px;
                left: 50%;
                transform: translateX(-50%);
                color: rgba(0, 210, 255, 0.7);
                font-size: 0.8rem;
                font-family: 'Ubuntu', monospace;
                animation: pulse-gentle 2s infinite;
                white-space: nowrap;
            }
            
            @keyframes text-appear {
                0% { opacity: 0; transform: translateY(10px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes typing-complete {
                0% { filter: brightness(1.2); }
                100% { filter: brightness(1); }
            }
            
            @keyframes pulse-gentle {
                0%, 100% { opacity: 0.5; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // ==================== УПРАВЛЕНИЕ МЕНЮ ====================
    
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
            
            const wasAutoMode = this.autoMode;
            if (wasAutoMode) {
                this.autoMode = false;
                this.elements.autoBtn.classList.remove('active');
            }
        } else {
            this.elements.pauseMenu.style.opacity = '0';
            
            setTimeout(() => {
                this.elements.pauseMenu.classList.add('hidden');
                this.elements.pauseMenu.style.display = 'none';
            }, 300);
        }
    }
    
    restartGame() {
        this.currentSceneId = null;
        this.currentSceneIndex = 0;
        this.currentDialogIndex = 0;
        this.dialogHistory = [];
        this.elements.logContent.innerHTML = '';
        this.loadSceneById('break_start');
        
        if (!this.elements.pauseMenu.classList.contains('hidden')) {
            this.togglePauseMenu();
        }
    }
    
    preloadImages() {
        console.log('🖼️ Предзагрузка изображений...');
        
        const imageUrls = [];
        
        Object.values(this.images.backgrounds).forEach(url => {
            imageUrls.push(url);
        });
        
        Object.values(this.images.characters).forEach(character => {
            Object.values(character).forEach(url => {
                imageUrls.push(url);
            });
        });
        
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
            img.onerror = () => {
                console.warn(`❌ Не удалось загрузить изображение: ${url}`);
            };
        });
    }
    
    getCharacterColor(charId) {
        const colors = {
            'nova': '#667eea',
            'timlid': '#36D1DC',
            'hr': '#FF9A9E',
            'sysadmin': '#FFD166',
            'senior_dev': '#4CAF50'
        };
        
        return colors[charId] || '#667eea';
    }
    
    // ==================== МЕТОДЫ ДЛЯ SKIP ====================
    
    setupSkipFunctionality() {
        const skipBtn = this.elements.skipBtn;
        
        skipBtn.replaceWith(skipBtn.cloneNode(true));
        this.elements.skipBtn = document.getElementById('skip-btn');
        
        this.elements.skipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            
            console.log('🖱️ Клик по кнопке SKIP');
            
            if (this.skipMode) {
                this.disableSkipMode();
                return;
            }
            
            this.showSkipConfirm();
        });
        
        this.elements.skipBtn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.elements.skipBtn.style.transform = 'scale(0.95)';
        });
        
        this.elements.skipBtn.addEventListener('mouseup', () => {
            this.elements.skipBtn.style.transform = 'scale(1)';
        });
        
        this.elements.skipBtn.addEventListener('mouseleave', () => {
            this.elements.skipBtn.style.transform = 'scale(1)';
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
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.skipConfirmShown) {
                e.preventDefault();
                this.hideSkipConfirm();
            }
        });
    }
    
    showSkipConfirm() {
        console.log('📦 Показываем окно подтверждения');
        
        this.skipConfirmShown = true;
        
        this.elements.skipConfirm.classList.remove('hidden');
        
        setTimeout(() => {
            this.elements.skipConfirm.classList.add('active');
        }, 10);
        
        document.body.style.overflow = 'hidden';
        this.elements.skipConfirm.style.pointerEvents = 'auto';
        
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
        console.log('📦 Скрываем окно подтверждения');
        
        this.skipConfirmShown = false;
        
        this.elements.skipConfirm.classList.remove('active');
        
        document.body.style.overflow = '';
        
        setTimeout(() => {
            this.elements.skipConfirm.classList.add('hidden');
        }, 300);
    }
    
    confirmSkip() {
        console.log('✅ Пропуск подтвержден');
        
        this.hideSkipConfirm();
        this.enableSkipMode();
        this.skipToGameStart();
    }
    
    enableSkipMode() {
        console.log('⏩ Включаем режим пропуска');
        
        this.skipMode = true;
        this.elements.skipBtn.classList.add('active');
        
        this.stopCurrentAnimation();
        
        const scene = this.story[this.currentSceneIndex];
        if (scene && scene.dialogs && scene.dialogs[this.currentDialogIndex]) {
            const dialog = scene.dialogs[this.currentDialogIndex];
            this.showTextInstantly(dialog.text);
        }
    }
    
    disableSkipMode() {
        console.log('⏸️ Выключаем режим пропуска');
        
        this.skipMode = false;
        this.elements.skipBtn.classList.remove('active');
        
        if (this.elements.skipProgress) {
            this.elements.skipProgress.style.width = '0%';
        }
    }
    
    skipToGameStart() {
        console.log('🚀 Быстрый переход к началу игры...');
        
        const container = document.querySelector('.novel-container');
        if (container) {
            container.style.transition = 'opacity 0.5s ease';
            container.style.opacity = '0';
        }
        
        setTimeout(() => {
            this.startGame();
        }, 500);
    }
    
    startSkipHold() {
        console.log('Удержание кнопки отключено');
        return;
    }
    
    updateSkipHold() {
        return;
    }
    
    completeSkipHold() {
        return;
    }
    
    cancelSkipHold() {
        if (this.skipHoldTimer) {
            clearInterval(this.skipHoldTimer);
            this.skipHoldTimer = null;
            if (this.elements.skipProgress) {
                this.elements.skipProgress.style.width = '0%';
            }
            console.log('❌ Удержание отменено');
        }
    }
}