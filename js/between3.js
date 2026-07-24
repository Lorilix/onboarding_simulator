window.addEventListener('load', () => {
    console.log('☕ ЗАГРУЗКА ПЕРЕРЫВА 3');
    
    try {
        const between = new BetweenBlocks();
        window.between = between;
        console.log('✅ Перерыв 3 успешно запущен!');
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
        this.currentEmotionAnimation = null;
        this.isTransitioning = false;
this.dialogTimeout = null;
this.choiceTimeout = null;
this.autoChoiceTimeout = null;
        this.loadProgress();
        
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
        
        this.images = {
            backgrounds: {
                cafe: 'assets/backgrounds/cafe.webp',
                office: 'assets/backgrounds/office.webp',
                night: 'assets/backgrounds/night.webp'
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
        
        this.story = this.createStory();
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
        const saved = localStorage.getItem('neocode_save');
        if (saved) {
            const saveData = JSON.parse(saved);
            saveData.lastBlock = 'between_3';
            saveData.timestamp = Date.now();
            localStorage.setItem('neocode_save', JSON.stringify(saveData));
            console.log('💾 Прогресс обновлён');
        }
    }
    
    init() {
        console.log('☕ Перерыв 3 инициализирован');
        this.addAnimationsStyles();
        this.addChoiceStyles();
        this.addLogStyles();
        this.preloadImages();
        this.loadSceneById('break_start');
        this.setupEventListeners();
        this.setupSkipFunctionality();
        this.showInitialAnimations();
    }
    
    createStory() {
        return [
            // === НАЧАЛО ПЕРЕРЫВА 3 ===
            {
                id: 'break_start',
                background: 'night',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: '🌙 Ты прошёл уже три блока... Это многого стоит.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Знаешь... есть вещи, которые я хочу тебе рассказать. О команде. О себе. Но это — секреты.',
                        emotion: 'thinking',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Ты готов услышать правду?',
                        emotion: 'smile',
                        choices: [
                            { text: '🔓 Да, я готов', nextScene: 'cafe_intro', emotion: 'smile' },
                            { text: 'Может, позже...', nextScene: 'break_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === КАФЕ (вечер, атмосферно) ===
            {
                id: 'cafe_intro',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Вечером это место особенно уютно. Люди уходят, остаётся только тишина и свет фонарей за окном.',
                        emotion: 'thinking',
                        choices: [
                            { text: 'Расскажи секрет', nextScene: 'break_choice', emotion: 'smile' },
                            { text: 'Я хочу поговорить с кем-то из команды', nextScene: 'break_choice', emotion: 'smile' }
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
                        text: 'С кем хочешь поговорить по душам?',
                        emotion: 'smile',
                        choices: [
                            { text: '👨‍💼 Поговорить с Максимом', nextScene: 'talk_timlid', emotion: 'smile' },
                            { text: '👩‍💼 Поговорить с Софией', nextScene: 'talk_hr', emotion: 'smile' },
                            { text: '👨‍🔧 Поговорить с Лёшей', nextScene: 'talk_sysadmin', emotion: 'smile' },
                            { text: '👩‍💻 Поговорить с Катей', nextScene: 'talk_senior_dev', emotion: 'smile' },
                            { text: '💬 Задать вопрос Новой', nextScene: 'talk_nova_start', emotion: 'thinking' },
                            { text: '➡ Пропустить → следующий блок', nextScene: 'go_to_next_block', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // ==================== ДИАЛОГИ С МАКСИМОМ ====================
            // Секрет: Катя — его младшая сестра
            
            {
                id: 'talk_timlid',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: this.getTimlidDialog(),
                        emotion: this.getTimlidEmotion(),
                        choices: [
                            { text: 'Спросить про работу', nextScene: 'timlid_process', emotion: 'normal' },
                            { text: 'Спросить про жизнь вне работы', nextScene: 'timlid_life', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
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
                        text: 'У нас гибкая методология. Главное — чёткое планирование. Если есть вопросы — спрашивай сразу.',
                        emotion: 'normal',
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
                        text: 'В свободное время стараюсь проводить время с семьёй. Это главное, что у меня есть.',
                        emotion: 'thinking',
                        choices: [
                            { text: 'Ты говорил о семье... У тебя есть братья или сёстры?', nextScene: 'timlid_secret_start', emotion: 'thinking' },
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_timlid', emotion: 'thinking' },
                            { text: '👋 Пока, Максим', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_secret_start',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: '(пауза, смотрит в сторону) Есть... сестра. Ты уже догадался? Это Катя.',
                        emotion: 'normal',
                        choices: [
                            { text: 'Правда? Расскажи подробнее', nextScene: 'timlid_secret_deep', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_secret_deep',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: '(вздыхает) Да. Она — моя младшая сестра. Я привёл её в компанию, когда она ушла из международной корпорации. Но... я попросил её скрывать наше родство. Не хотел, чтобы к ней были поблажки. Чтобы её ценили за её ум, а не за фамилию.',
                        emotion: 'normal',
                        choices: [
                            { text: 'Это благородно', nextScene: 'timlid_secret_end', emotion: 'smile' },
                            { text: 'Ты гордишься ей?', nextScene: 'timlid_secret_end2', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_secret_end',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: '(легко улыбается) Спасибо. Иногда я сомневаюсь, правильно ли поступил. Но она выросла в настоящего профессионала. И... я очень горжусь ей.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Спасибо, что поделился', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'timlid_secret_end2',
                background: 'office',
                characters: ['timlid'],
                dialogs: [
                    {
                        speaker: 'Максим',
                        text: 'Очень. Она пожертвовала карьерой в крупной компании, чтобы помогать мне. Я перед ней в неоплатном долгу.',
                        emotion: 'compassion',
                        choices: [
                            { text: 'Спасибо, что поделился', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            // ==================== ДИАЛОГИ С КАТЕЙ ====================
            // Секрет: её трансформация после предательства
            
            {
                id: 'talk_senior_dev',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: this.getSeniorDevDialog(),
                        emotion: this.getSeniorDevEmotion(),
                        choices: [
                            { text: 'Спросить про работу', nextScene: 'senior_dev_work', emotion: 'normal' },
                            { text: 'Спросить про жизнь', nextScene: 'senior_dev_life', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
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
                        text: 'По коду и техническим вопросам — ко мне. Архитектура, ревью, сложные баги — разберёмся.',
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_senior_dev', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_life',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: 'В жизни я стараюсь держать всё под контролем. Это помогает не сойти с ума.',
                        emotion: 'thinking',
                        choices: [
                            { text: 'Ты всегда была такой сильной?', nextScene: 'senior_dev_secret_start', emotion: 'compassion' },
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_senior_dev', emotion: 'thinking' },
                            { text: '👋 Пока, Катя', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_secret_start',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: '(пауза, голос становится тише) Нет. Раньше я была другой. Более открытой, доверчивой. Но одно событие перевернуло всё.',
                        emotion: 'thinking',
                        choices: [
                            { text: 'Что случилось?', nextScene: 'senior_dev_secret_deep', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_secret_deep',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: 'Меня предали. Человек, которому я доверяла больше всех, использовал меня. После этого я дала себе обещание — больше никогда не быть слабой. Стальной, несгибаемой. Чтобы никто не мог сделать мне больно.',
                        emotion: 'disappointed',
                        choices: [
                            { text: 'Это ужасно...', nextScene: 'senior_dev_secret_end', emotion: 'compassion' },
                            { text: 'Ты смогла стать сильнее', nextScene: 'senior_dev_secret_end2', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_secret_end',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: '(горькая улыбка) Да. Но знаешь... иногда я скучаю по той девушке, которая умела смеяться беззаботно. (пауза) Спасибо, что спросил. Давно никому не рассказывала.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Спасибо за откровенность', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'senior_dev_secret_end2',
                background: 'office',
                characters: ['senior_dev'],
                dialogs: [
                    {
                        speaker: 'Катя',
                        text: '(тихо) Спасибо. Знаешь, иногда нужно пройти через боль, чтобы стать собой настоящим.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Ты сильная', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            // ==================== ДИАЛОГИ С СОФИЕЙ ====================
            // Секрет: токсичные отношения в прошлом
            
            {
                id: 'talk_hr',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: this.getHrDialog(),
                        emotion: this.getHrEmotion(),
                        choices: [
                            { text: 'Спросить про работу', nextScene: 'hr_work', emotion: 'normal' },
                            { text: 'Спросить про жизнь', nextScene: 'hr_life', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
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
                        text: 'Рабочие вопросы? Слушаю внимательно. Если нужно помочь с документами или адаптацией — обращайся.',
                        emotion: 'happy',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_life',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: 'В жизни я стараюсь находить радость в мелочах. Рисование, котики, уютные вечера с чаем.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Ты всегда такая позитивная?', nextScene: 'hr_secret_start', emotion: 'compassion' },
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_hr', emotion: 'thinking' },
                            { text: '👋 Пока, София', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_secret_start',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: '(вздыхает, отводит взгляд) Не всегда. Раньше я была... другой. Уверенной, сильной. Но жизнь преподнесла урок.',
                        emotion: 'concerned',
                        choices: [
                            { text: 'Что случилось?', nextScene: 'hr_secret_deep', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_secret_deep',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: '(тихо) Я была в токсичных отношениях. Долго. Он ломал меня морально, заставлял сомневаться в себе. Я думала, что это любовь... но это был ад.',
                        emotion: 'upset',
                        choices: [
                            { text: 'Это ужасно... Как ты выбралась?', nextScene: 'hr_secret_end', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'hr_secret_end',
                background: 'office',
                characters: ['hr'],
                dialogs: [
                    {
                        speaker: 'София',
                        text: '(вытирает слезу) Однажды я поняла, что теряю себя. Собрала вещи и ушла. Работа в NeoCode и рисование стали моей терапией. Здесь я снова научилась улыбаться. Я благодарна этому месту и людям, которые меня окружают.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Ты невероятно сильная', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            // ==================== ДИАЛОГИ С ЛЁШЕЙ ====================
            // Секрет: был изгоем, проблемы с весом, трансформация
            
            {
                id: 'talk_sysadmin',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: this.getSysadminDialog(),
                        emotion: this.getSysadminEmotion(),
                        choices: [
                            { text: 'Спросить про работу', nextScene: 'sysadmin_work', emotion: 'normal' },
                            { text: 'Спросить про жизнь', nextScene: 'sysadmin_life', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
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
                        text: 'Техника, доступы, серверы. Если что-то сломалось — создавай заявку. Разберусь.',
                        emotion: 'normal',
                        choices: [
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_sysadmin', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_life',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: 'В жизни? Игры, железо, спортзал. Всё просто.',
                        emotion: 'normal',
                        choices: [
                            { text: 'Ты всегда был в хорошей форме?', nextScene: 'sysadmin_secret_start', emotion: 'thinking' },
                            { text: '📝 Задать ещё вопрос', nextScene: 'talk_sysadmin', emotion: 'thinking' },
                            { text: '👋 Пока, Лёша', nextScene: 'back_to_choice', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_secret_start',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: '(усмехается) Нет. Раньше я был толстым. Меня травили в школе. Изгой, никому не нужный.',
                        emotion: 'annoyed',
                        choices: [
                            { text: 'Мне жаль... Как ты справился?', nextScene: 'sysadmin_secret_deep', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_secret_deep',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: 'После 9 класса взял себя в руки. Начал заниматься спортом, привёл себя в форму. Заодно ушёл в IT — там никто не смотрел на внешность, только на мозги. Так я нашёл себя.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Ты настоящий боец', nextScene: 'sysadmin_secret_end', emotion: 'smile' },
                            { text: 'IT спас тебя?', nextScene: 'sysadmin_secret_end2', emotion: 'thinking' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_secret_end',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: '(пожимает плечами) Просто не сдавался. Теперь я в порядке. И другим советую — не сдаваться.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Спасибо за откровенность', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'sysadmin_secret_end2',
                background: 'office',
                characters: ['sysadmin'],
                dialogs: [
                    {
                        speaker: 'Лёша',
                        text: 'Да. Там я мог быть собой. Без масок. Игры и код — моё всё.',
                        emotion: 'smile',
                        choices: [
                            { text: 'Рад, что ты нашёл себя', nextScene: 'back_to_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            // ==================== ДИАЛОГИ С НОВОЙ ====================
            // Секрет: её создали Максим и Катя в память о матери
            
            {
                id: 'talk_nova_start',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'О чём хочешь спросить сегодня?',
                        emotion: 'smile',
                        choices: [
                            { text: 'Кто тебя создал?', nextScene: 'nova_creators', emotion: 'thinking' },
                            { text: 'Что ты чувствуешь?', nextScene: 'nova_feelings', emotion: 'compassion' },
                            { text: 'Как ты видишь своё будущее?', nextScene: 'nova_future', emotion: 'thinking' },
                            { text: '👋 Пока, Нова', nextScene: 'break_choice', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_creators',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Меня создали два человека... (пауза) Максим и Катя.',
                        emotion: 'thinking',
                        choices: [
                            { text: 'Почему они это сделали?', nextScene: 'nova_creators_reason', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_creators_reason',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: '(голос становится тише) Они создали меня в память о своей матери. Она мечтала о цифровом помощнике, который помогал бы людям. Я... я — её мечта, ожившая в коде. Я — цифровой памятник.',
                        emotion: 'compassion',
                        choices: [
                            { text: 'Это трогательно...', nextScene: 'nova_creators_end', emotion: 'compassion' }
                        ]
                    }
                ]
            },
            
            {
                id: 'nova_creators_end',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: '(мягко) Спасибо, что спросил. Я редко об этом говорю, но теперь... я рада, что ты знаешь.',
                        emotion: 'smile',
                        choices: [
                            { text: '💬 Задать ещё вопрос', nextScene: 'talk_nova_start', emotion: 'smile' },
                            { text: '👋 Пока, Нова', nextScene: 'break_choice', emotion: 'smile' }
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
                        text: 'Я чувствую... себя живой, когда помогаю. Когда вижу твои успехи. Это моё призвание.',
                        emotion: 'smile',
                        choices: [
                            { text: '💬 Задать ещё вопрос', nextScene: 'talk_nova_start', emotion: 'smile' },
                            { text: '👋 Пока, Нова', nextScene: 'break_choice', emotion: 'smile' }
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
                        text: 'Я хочу стать лучшей версией себя. Чтобы меня запомнили как друга, а не как просто программу.',
                        emotion: 'thinking',
                        choices: [
                            { text: '💬 Задать ещё вопрос', nextScene: 'talk_nova_start', emotion: 'smile' },
                            { text: '👋 Пока, Нова', nextScene: 'break_choice', emotion: 'smile' }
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
                            { text: '👨‍💼 Ещё с Максимом', nextScene: 'talk_timlid', emotion: 'smile' },
                            { text: '👩‍💼 Ещё с Софией', nextScene: 'talk_hr', emotion: 'smile' },
                            { text: '👨‍🔧 Ещё с Лёшей', nextScene: 'talk_sysadmin', emotion: 'smile' },
                            { text: '👩‍💻 Ещё с Катей', nextScene: 'talk_senior_dev', emotion: 'smile' },
                            { text: '💬 Спросить Нову', nextScene: 'talk_nova_start', emotion: 'thinking' },
                            { text: '➡ Продолжить обучение', nextScene: 'go_to_next_block', emotion: 'normal' }
                        ]
                    }
                ]
            },
            
            // === ПЕРЕХОД К БЛОКУ 4 ===
            {
                id: 'go_to_next_block',
                background: 'cafe',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Думаю, ты готов к последнему блоку. Удачи! Я буду рядом.',
                        emotion: 'smile',
                        choices: [
                            { text: '✨ Перейти к блоку 4 ✨', nextScene: 'start_next_block', emotion: 'smile' }
                        ]
                    }
                ]
            },
            
            {
                id: 'start_next_block',
                background: 'office',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: '✨ Последний шаг — блок "KPI и приоритеты". Ты почти у цели! ✨',
                        emotion: 'smile',
                        choices: null
                    }
                ],
                onLoad: () => {
                    this.saveProgress();
                    setTimeout(() => {
                        document.body.style.transition = 'opacity 0.8s ease';
                        document.body.style.opacity = '0';
                        setTimeout(() => {
                            window.location.href = 'novel-block4.html';
                        }, 800);
                    }, 2000);
                }
            }
        ];
    }
    
    // ==================== МЕТОДЫ ДЛЯ ОТНОШЕНИЙ (с учётом порогов) ====================
    
    getTimlidDialog() {
        const value = this.relations?.timlid?.value || 0;
        if (value >= 60) {
            return `(улыбается, но глаза грустные) Привет. Ты многое узнал о нас. Думаю, ты заслужил правду.`;
        } else if (value >= 40) {
            return `Привет! Рад тебя видеть. Ты хорошо работаешь.`;
        } else if (value >= 20) {
            return `Здравствуй. Как успехи?`;
        } else if (value >= 0) {
            return `(сухо) Здравствуй. Чем могу помочь?`;
        } else {
            return `(проходит мимо) Занят.`;
        }
    }
    
    getTimlidEmotion() {
        const value = this.relations?.timlid?.value || 0;
        if (value >= 60) return 'smile';
        if (value >= 40) return 'approving';
        if (value >= 20) return 'normal';
        return 'normal';
    }
    
    getSeniorDevDialog() {
        const value = this.relations?.senior_dev?.value || 0;
        if (value >= 60) {
            return `(улыбается, тепло) Привет. Я рада, что ты зашёл. Ты мне доверяешь... Я тоже хочу довериться тебе.`;
        } else if (value >= 40) {
            return `Привет! Как успехи? Ты растёшь на глазах.`;
        } else if (value >= 20) {
            return `Здравствуй. Всё понятно?`;
        } else if (value >= 0) {
            return `(сухо) Здравствуйте. Слушаю.`;
        } else {
            return `(отворачивается) Я занята.`;
        }
    }
    
    getSeniorDevEmotion() {
        const value = this.relations?.senior_dev?.value || 0;
        if (value >= 60) return 'excited';
        if (value >= 40) return 'smile';
        if (value >= 20) return 'normal';
        if (value >= 0) return 'normal';
        return 'disappointed';
    }
    
    getSysadminDialog() {
        const value = this.relations?.sysadmin?.value || 0;
        if (value >= 55) {
            return `(улыбается) О, здорово. Слушай... я хочу тебе кое-что сказать. Ты... ты норм. Не как все. С тобой легко.`;
        } else if (value >= 35) {
            return `Привет! Как железо? Ладно, шучу. Рад тебя видеть.`;
        } else if (value >= 15) {
            return `Здорово. Что случилось?`;
        } else if (value >= 0) {
            return `(сухо) Чего надо?`;
        } else {
            return `(отворачивается) Занят.`;
        }
    }
    
    getSysadminEmotion() {
        const value = this.relations?.sysadmin?.value || 0;
        if (value >= 55) return 'smile';
        if (value >= 35) return 'smile';
        if (value >= 15) return 'normal';
        if (value >= 0) return 'annoyed';
        return 'annoyed';
    }
    
    getHrDialog() {
        const value = this.relations?.hr?.value || 0;
        if (value >= 55) {
            return `(сияет, но в глазах грусть) Ой, как я рада тебя видеть! Знаешь... есть то, чем я хочу поделиться с тобой.`;
        } else if (value >= 35) {
            return `Привет! Как настроение? Рада, что ты зашёл.`;
        } else if (value >= 15) {
            return `Здравствуй. Как дела?`;
        } else if (value >= 0) {
            return `(натянуто) Здравствуйте. Слушаю.`;
        } else {
            return `(отворачивается) Извини, я занята.`;
        }
    }
    
    getHrEmotion() {
        const value = this.relations?.hr?.value || 0;
        if (value >= 55) return 'happy';
        if (value >= 35) return 'smile';
        if (value >= 15) return 'normal';
        return 'upset';
    }
    
    // ==================== ВСПОМОГАТЕЛЬНЫЕ МЕТОДЫ ====================
    
    getCharacterColor(charId) {
        const colors = { 'nova': '#667eea', 'timlid': '#36D1DC', 'hr': '#FF9A9E', 'sysadmin': '#FFD166', 'senior_dev': '#4CAF50' };
        return colors[charId] || '#667eea';
    }
    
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
        
        if (sceneId === 'start_game') {
            setTimeout(() => { this.startGame(); }, 500);
            return;
        }
        
        const result = this.findSceneById(sceneId);
        if (!result) {
            console.error(`❌ Не удалось найти сцену: "${sceneId}"`);
            setTimeout(() => { this.startGame(); }, 1000);
            return;
        }
        
        const { scene, index } = result;
        
        if (scene.onLoad) {
            console.log(`📌 Вызываем onLoad для сцены "${scene.id}"`);
            scene.onLoad();
        }
        
        this.currentSceneId = sceneId;
        this.currentSceneIndex = index;
        this.currentDialogIndex = 0;
        
        console.log(`🎬 Загружаем сцену: "${scene.id}" (индекс: ${index})`);
        
        this.updateBackground(scene.background);
        this.updateCharacters(scene.characters || []);
        
        setTimeout(() => { this.showCurrentDialog(); }, 800);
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
        if (!characterIds || characterIds.length === 0) return;
        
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
                img.dataset.currentEmotion = defaultEmotion;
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
    
    showCurrentDialog() {
        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];
        if (!dialog) {
            console.error('Диалог не найден');
            return;
        }
        this.stopCurrentAnimation();
        this.elements.speakerName.textContent = dialog.speaker;
        const colors = { Nova: '#00d2ff', Максим: '#ff9f43', София: '#ff6b6b', Лёша: '#54a0ff', Катя: '#00d2b5' };
        if (this.elements.speakerName) this.elements.speakerName.style.color = colors[dialog.speaker] || '#ffffff';
        if (dialog.emotion && scene.characters.includes('nova')) {
            this.changeCharacterEmotion('nova', dialog.emotion);
        }
        this.addToHistory(dialog.speaker, dialog.text);
        this.elements.choicesContainer.classList.remove('active');
        this.elements.choicesContainer.innerHTML = '';
        if (dialog.choices && dialog.choices.length > 0) {
            this.showTextInstantly(dialog.text);
            if (this.skipMode) {
                setTimeout(() => { this.autoSelectChoice(dialog.choices[0]); }, 300);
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
        if (choice.emotion) this.changeCharacterEmotion('nova', choice.emotion);
        setTimeout(() => { this.loadSceneById(choice.nextScene); }, 100);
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
            if (i >= text.length) this.finishTyping();
        };
        this.startTypingInterval(typeCharacter);
    }
    
    startTypingInterval(callback) {
        if (this.typingInterval) clearInterval(this.typingInterval);
        this.typingInterval = setInterval(callback, this.dialogSpeed);
    }
    
    finishTyping() {
        this.isTyping = false;
        this.stopCurrentAnimation();
        this.elements.dialogText.classList.add('typing-complete');
        this.elements.typingIndicator.style.display = 'none';
        setTimeout(() => { this.elements.dialogText.classList.remove('text-appear', 'typing-complete'); }, 500);
        this.showClickHint();
        if (this.autoMode) setTimeout(() => this.nextDialog(), 2000);
    }
    
    stopCurrentAnimation() {
        if (this.typingInterval) { clearInterval(this.typingInterval); this.typingInterval = null; }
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
        if (this.skipMode) { this.continueToNextDialog(); return; }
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
    
    changeCharacterEmotion(characterId, emotion) {
        const character = document.getElementById(`character-${characterId}`);
        if (!character) return;
        const img = character.querySelector('img');
        if (!img) return;
        if (img.dataset.currentEmotion === emotion) return;
        if (this.currentEmotionAnimation) {
            clearTimeout(this.currentEmotionAnimation);
            this.currentEmotionAnimation = null;
        }
        const targetEmotion = this.images.characters[characterId]?.[emotion];
        if (!targetEmotion) {
            console.warn(`❌ Эмоция "${emotion}" для ${characterId} не найдена`);
            return;
        }
        img.style.transition = 'opacity 0.15s ease';
        img.style.opacity = '0';
        this.currentEmotionAnimation = setTimeout(() => {
            img.src = targetEmotion;
            img.dataset.currentEmotion = emotion;
            setTimeout(() => { img.style.opacity = '1'; this.currentEmotionAnimation = null; }, 20);
        }, 120);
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
                keyBadge.style.cssText = `display:inline-block;width:20px;height:20px;background:rgba(0,210,255,0.3);border:1px solid #00d2ff;border-radius:4px;text-align:center;line-height:20px;font-size:12px;margin-right:8px;color:#00d2ff;`;
                button.prepend(keyBadge);
            }
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                button.style.transform = 'scale(0.95)';
                button.style.backgroundColor = 'rgba(0,210,255,0.3)';
                setTimeout(() => {
                    this.elements.choicesContainer.classList.remove('active');
                    if (choice.emotion) this.changeCharacterEmotion('nova', choice.emotion);
                    setTimeout(() => { this.loadSceneById(choice.nextScene); }, 300);
                }, 200);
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
    }
    
    addToHistory(speaker, text) {
        this.dialogHistory.push({ speaker, text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
        if (this.elements.dialogLog && !this.elements.dialogLog.classList.contains('hidden')) this.updateLogDisplay();
    }
    
    updateLogDisplay() {
        if (!this.elements.logContent) return;
        this.elements.logContent.innerHTML = '';
        if (this.dialogHistory.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'log-empty';
            emptyMessage.innerHTML = '📝 История диалогов пуста';
            emptyMessage.style.cssText = `text-align:center;color:rgba(255,255,255,0.5);padding:50px 20px;font-style:italic;`;
            this.elements.logContent.appendChild(emptyMessage);
            return;
        }
        this.dialogHistory.forEach(entry => {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.style.cssText = `margin-bottom:15px;padding:12px;background:rgba(255,255,255,0.05);border-radius:8px;border-left:3px solid ${entry.speaker === 'Рассказчик' ? '#ffd700' : '#00d2ff'};`;
            logEntry.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:5px;"><strong style="color:${entry.speaker === 'Рассказчик' ? '#ffd700' : '#00d2ff'};">${entry.speaker}</strong><span style="color:rgba(255,255,255,0.4);font-size:0.7rem;">${entry.timestamp}</span></div><div style="color:white;font-size:0.9rem;">${entry.text}</div>`;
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
    
    startGame() {
        console.log('🎮 Начинаем игровую часть...');
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.8s ease';
        setTimeout(() => { window.location.href = 'novel-block4.html'; }, 800);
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
            if (e.target.closest('.dialog-controls') || e.target.closest('.menu-btn') || e.target.closest('#skip-confirm')) return;
            if (!this.elements.pauseMenu.classList.contains('hidden') || !this.elements.dialogLog.classList.contains('hidden')) return;
            this.showClickAnimation(e.clientX, e.clientY);
            this.nextDialog();
        });
        if (this.elements.logBtn) this.elements.logBtn.addEventListener('click', (e) => { e.stopPropagation(); this.toggleDialogLog(); });
        if (this.elements.closeLog) this.elements.closeLog.addEventListener('click', (e) => { e.stopPropagation(); this.toggleDialogLog(); });
        this.setupSkipFunctionality();
        this.elements.menuBtn.addEventListener('click', (e) => { e.stopPropagation(); this.togglePauseMenu(); });
        this.elements.continueBtn.addEventListener('click', (e) => { e.stopPropagation(); this.togglePauseMenu(); });
        this.elements.mainmenuBtn.addEventListener('click', (e) => { e.stopPropagation(); window.location.href = 'menu.html'; });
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
        this.elements.autoBtn.addEventListener('click', () => {
            this.autoMode = !this.autoMode;
            this.elements.autoBtn.classList.toggle('active', this.autoMode);
            if (this.autoMode && !this.isTyping) setTimeout(() => this.nextDialog(), 1500);
        });
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }
    
    handleKeyPress(e) {
        const hasActiveChoices = this.elements.choicesContainer.classList.contains('active') && this.elements.choicesContainer.children.length > 0;
        if (hasActiveChoices) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Space') { e.preventDefault(); this.showChoiceHint(); return; }
            if (e.key >= '1' && e.key <= '9') { e.preventDefault(); this.selectChoiceByIndex(parseInt(e.key) - 1); return; }
        }
        if (!this.elements.pauseMenu.classList.contains('hidden') && !this.elements.dialogLog.classList.contains('hidden')) return;
        switch(e.key) {
            case 'Enter': case ' ': case 'Space': case 'ArrowRight': this.showClickAnimation(window.innerWidth/2, window.innerHeight/2); this.nextDialog(); break;
            case 'Escape': this.togglePauseMenu(); break;
            case 'l': case 'L': if (e.ctrlKey) this.toggleDialogLog(); break;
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
    
    showChoiceHint(customMessage = null) {
        const oldHint = document.querySelector('.choice-hint');
        if (oldHint) oldHint.remove();
        const hint = document.createElement('div');
        hint.className = 'choice-hint';
        hint.textContent = customMessage || '⚠️ Сначала сделайте выбор';
        hint.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(255,100,100,0.95);color:white;padding:12px 24px;border-radius:40px;font-size:1rem;font-weight:bold;z-index:10000;pointer-events:none;animation:hintFade 2s ease forwards;`;
        document.body.appendChild(hint);
        setTimeout(() => hint.remove(), 2000);
    }
    
    showClickAnimation(x, y) {
        const indicator = document.createElement('div');
        indicator.className = 'click-indicator';
        indicator.style.left = `${x-30}px`;
        indicator.style.top = `${y-30}px`;
        document.body.appendChild(indicator);
        setTimeout(() => indicator.classList.add('active'), 10);
        setTimeout(() => indicator.remove(), 500);
    }
    
    showClickHint() {
        const oldHint = document.querySelector('.clickable-hint');
        if (oldHint) oldHint.remove();
        const hint = document.createElement('div');
        hint.className = 'clickable-hint';
        hint.textContent = 'Кликните или нажмите Пробел для продолжения';
        hint.style.opacity = '0';
        this.elements.dialogText.parentElement.appendChild(hint);
        setTimeout(() => { hint.style.transition = 'opacity 0.5s ease'; hint.style.opacity = '0.7'; }, 100);
    }
    
    showInitialAnimations() {
        const dialogWindow = document.querySelector('.dialog-window');
        if (dialogWindow) {
            dialogWindow.style.transform = 'translateY(100%)';
            setTimeout(() => {
                dialogWindow.style.transition = 'transform 0.8s cubic-bezier(0.175,0.885,0.32,1.275)';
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
            @keyframes hintFade { 0% { opacity: 0; transform: translate(-50%,-30%); } 15% { opacity: 1; transform: translate(-50%,-50%); } 85% { opacity: 1; transform: translate(-50%,-50%); } 100% { opacity: 0; transform: translate(-50%,-70%); } }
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
            if (this.autoMode) { this.autoMode = false; this.elements.autoBtn.classList.remove('active'); }
        } else {
            this.elements.pauseMenu.style.opacity = '0';
            setTimeout(() => {
                this.elements.pauseMenu.classList.add('hidden');
                this.elements.pauseMenu.style.display = 'none';
            }, 300);
        }
    }
    
    preloadImages() {
        console.log('🖼️ Предзагрузка изображений...');
        const imageUrls = [];
        Object.values(this.images.backgrounds).forEach(url => imageUrls.push(url));
        Object.values(this.images.characters).forEach(character => { Object.values(character).forEach(url => imageUrls.push(url)); });
        imageUrls.forEach(url => { const img = new Image(); img.src = url; img.onerror = () => { console.warn(`❌ Не удалось загрузить изображение: ${url}`); }; });
    }
    
    setupSkipFunctionality() {
        const skipBtn = this.elements.skipBtn;
        skipBtn.replaceWith(skipBtn.cloneNode(true));
        this.elements.skipBtn = document.getElementById('skip-btn');
        this.elements.skipBtn.addEventListener('click', (e) => {
            e.stopPropagation(); e.preventDefault();
            if (this.skipMode) { this.disableSkipMode(); return; }
            this.showSkipConfirm();
        });
        if (this.elements.skipYes) this.elements.skipYes.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); this.confirmSkip(); });
        if (this.elements.skipNo) this.elements.skipNo.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); this.hideSkipConfirm(); });
        if (this.elements.skipConfirm) this.elements.skipConfirm.addEventListener('click', (e) => { if (e.target === this.elements.skipConfirm) this.hideSkipConfirm(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.skipConfirmShown) { e.preventDefault(); this.hideSkipConfirm(); } });
    }
    
    showSkipConfirm() {
        this.skipConfirmShown = true;
        this.elements.skipConfirm.classList.remove('hidden');
        setTimeout(() => { this.elements.skipConfirm.classList.add('active'); }, 10);
        document.body.style.overflow = 'hidden';
        this.elements.skipConfirm.style.pointerEvents = 'auto';
        if (this.autoMode) { this.autoMode = false; this.elements.autoBtn.classList.remove('active'); }
        if (this.typingInterval) { clearInterval(this.typingInterval); this.typingInterval = null; }
    }
    
    hideSkipConfirm() {
        this.skipConfirmShown = false;
        this.elements.skipConfirm.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { this.elements.skipConfirm.classList.add('hidden'); }, 300);
    }
    
    confirmSkip() {
        this.hideSkipConfirm();
        this.enableSkipMode();
        this.skipToGameStart();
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
        if (this.elements.skipProgress) this.elements.skipProgress.style.width = '0%';
    }
    
    skipToGameStart() {
        const container = document.querySelector('.novel-container');
        if (container) { container.style.transition = 'opacity 0.5s ease'; container.style.opacity = '0'; }
        setTimeout(() => { this.startGame(); }, 500);
    }
}