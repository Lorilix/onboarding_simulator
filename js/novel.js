// novel.js - Полная версия с новой структурой
window.addEventListener('load', () => {
    console.log('=== ЗАГРУЗКА NEOCODE NOVEL ===');
    
    try {
        const game = new VisualNovel();
        window.game = game;
        console.log('✅ Игра успешно запущена!');
        
    } catch (error) {
        console.error('❌ Ошибка запуска:', error);
    }
});

class VisualNovel {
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
            this.skipMode = false;
        this.skipHoldTimer = null;
        this.skipHoldDuration = 2000; // 2 секунды удержания
        this.skipHoldStart = 0;
        this.skipConfirmShown = false;
        this.isTransitioning = false;
this.dialogTimeout = null;
this.choiceTimeout = null;
this.autoChoiceTimeout = null;
        // Находим все DOM элементы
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
            settingsBtn: document.getElementById('settings-btn')
        };
        this.elements.skipConfirm = document.getElementById('skip-confirm');
        this.elements.skipYes = document.getElementById('skip-yes');
        this.elements.skipNo = document.getElementById('skip-no');
        this.elements.skipProgress = document.getElementById('skip-progress');
        // Загрузка изображений
        this.images = {
            backgrounds: {
                morning: 'assets/backgrounds/morning.webp',
                lobby: 'assets/backgrounds/lobby.webp'
            },
            characters: {
                nova: {
                    normal: 'assets/characters/nova-normal.png',
                    smile: 'assets/characters/nova-smile.png',
                    thinking: 'assets/characters/nova-thinking.png',
                    laugh: 'assets/characters/nova-laugh.png',
                    compassion: 'assets/characters/nova-compassion.png'
                }
            }
        };
        
        // История игры
        this.story = this.createStory();
        
        // Инициализация
        this.init();
    }
    
    // ==================== ИНИЦИАЛИЗАЦИЯ ====================
    
    init() {
    console.log('🎭 Движок визуальной новеллы инициализирован');
    
    // Добавляем стили для анимаций
    this.addAnimationsStyles();
    
    // Добавляем стили для выбора
    this.addChoiceStyles();
    this.addLogStyles();
    // Предзагрузка изображений
    this.preloadImages();
    
    // Начальная загрузка
    this.loadSceneById('morning_street');
    
    // Настройка событий
    this.setupEventListeners();
    
    // Настройка функциональности пропуска
    this.setupSkipFunctionality(); // Добавьте эту строку
    
    // Начальные анимации
    this.showInitialAnimations();
}
    
    // ==================== СОЗДАНИЕ ИСТОРИИ ====================
    
    createStory() {
        return [
            // СЦЕНА 0: Утро перед офисом
            {
                id: 'morning_street',
                background: 'morning',
                characters: [],
                dialogs: [
                    {
                        speaker: 'Рассказчик',
                        text: 'Утро. Город только начинает своё движение. Солнце, ещё не набравшее полную силу, мягко подсвечивает горизонт, превращая облака в невесомые полотна нежно-оранжевого и розового. Лёгкий ветер доносит запах свежесваренного кофе из уличных кофеен. Где-то вдалеке слышен приглушённый шум первых автомобилей, а тротуары только начинают наполняться спешащими людьми.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Рассказчик',
                        text: 'Ты замираешь перед современным небоскрёбом, устремлённым вверх стеклянными гранями. Солнечные зайчики скользят по идеально чистой поверхности фасада, где строгой подсветкой выведено название компании — "NeoCode". Входная группа встречает широкими дверями из тонированного стекла, за которыми угадывается просторный холл В отражении видно, как мимо спешат первые сотрудники с чашками кофе в руках. Охранник на входе приветливо кивает. Сегодня твой первый рабочий день.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Рассказчик',
                        text: 'В руках ты держишь кофе, который, кажется, единственное, что не дает тебе развернуться и уйти.',
                        emotion: null,
                        choices: [
                            {
                                text: '☕ Сделать глоток кофе и глубоко вдохнуть',
                                nextScene: 'coffee_reaction',
                                emotion: null,
                                effect: 'calm'
                            },
                            {
                                text: '📱 Проверить телефон в последний раз',
                                nextScene: 'phone_reaction',
                                emotion: null,
                                effect: 'distracted'
                            },
                            {
                                text: '👔 Поправить галстук/воротник',
                                nextScene: 'tie_reaction',
                                emotion: null,
                                effect: 'confident'
                            }
                        ]
                    }
                ]
            },
            
            // РЕАКЦИИ НА ВЫБОР 1: Кофе
            {
                id: 'coffee_reaction',
                background: 'morning',
                characters: [],
                dialogs: [
                    {
                        speaker: 'Рассказчик',
                        text: 'Теплый глоток кофе разливается по телу, принося долгожданное спокойствие. Горьковатый вкус бодрит, а пар согревает лицо.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Рассказчик',
                        text: 'Ты делаешь глубокий вдох, и тревога понемногу отступает. "Все будет хорошо", — говоришь ты себе и делаешь шаг вперед.',
                        emotion: null,
                        choices: [
                            {
                                text: 'Войти в офис',
                                nextScene: 'lobby_intro',
                                emotion: null,
                                effect: 'enter'
                            }
                        ]
                    }
                ]
            },
            
            // РЕАКЦИИ НА ВЫБОР 2: Телефон
            {
                id: 'phone_reaction',
                background: 'morning',
                characters: [],
                dialogs: [
                    {
                        speaker: 'Рассказчик',
                        text: 'Ты достаешь телефон. На экране — сообщение от друзей: "Удачи в первый день!". Несколько лайков под твоей вчерашней фотографией.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Рассказчик',
                        text: 'На секунду кажется, что мир за пределами офиса продолжает жить своей жизнью. Это успокаивает. Ты убираешь телефон и киваешь сам себе.',
                        emotion: null,
                        choices: [
                            {
                                text: 'Войти в офис',
                                nextScene: 'lobby_intro',
                                emotion: null,
                                effect: 'enter'
                            }
                        ]
                    }
                ]
            },
            
            // РЕАКЦИИ НА ВЫБОР 3: Галстук
            {
                id: 'tie_reaction',
                background: 'morning',
                characters: [],
                dialogs: [
                    {
                        speaker: 'Рассказчик',
                        text: 'Ты поправляешь галстук (или воротник). Маленький жест, но он придает уверенности. "Я выгляжу профессионально", — думаешь ты.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Рассказчик',
                        text: 'Осанка выпрямляется, плечи расправляются. Ты готов встретить новый вызов. Сегодня ты покажешь, на что способен.',
                        emotion: null,
                        choices: [
                            {
                                text: 'Войти в офис',
                                nextScene: 'lobby_intro',
                                emotion: null,
                                effect: 'enter'
                            }
                        ]
                    }
                ]
            },
            
            // СЦЕНА: Лобби (общая для всех)
            {
                id: 'lobby_intro',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Рассказчик',
                        text: 'Стеклянные двери бесшумно разъезжаются в стороны. Внутри - просторное лобби в стиле хай-тек.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Рассказчик',
                        text: 'Голографические дисплеи показывают последние новости компании. В воздухе пахнет свежим кофе и инновациями.',
                        emotion: null,
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Привет! Прекрасное утро, не так ли?',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Я Nova — твой цифровой проводник по онбордингу. Рада видеть тебя в первый рабочий день!',
                        emotion: 'normal',
                        choices: [
                            {
                                text: 'Привет! Тоже рад знакомству',
                                nextScene: 'nova_response_friendly',
                                emotion: 'smile',
                                effect: 'friendly'
                            },
                            {
                                text: 'Здравствуйте. Интересная система сопровождения',
                                nextScene: 'nova_response_professional',
                                emotion: 'normal',
                                effect: 'professional'
                            }
                        ]
                    }
                ]
            },
            
            // ОТВЕТ 1 Nova: Дружелюбный
            {
                id: 'nova_response_friendly',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Ха-ха, спасибо! Мне тоже приятно с тобой работать. Уверена, мы отлично поладим!',
                        emotion: 'laugh',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Давай я расскажу, что тебя ждет сегодня. У нас подготовлена интересная программа адаптации.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Слушаю',
                                nextScene: 'plan_explanation',
                                emotion: 'normal',
                                effect: 'listen'
                            }
                        ]
                    }
                ]
            },
            
            // ОТВЕТ 2 Nova: Профессиональный
            {
                id: 'nova_response_professional',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Спасибо! Да, наша система онбординга действительно уникальна. Мы инвестируем в комфорт новых сотрудников.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Позвольте ознакомить вас с планом на сегодняшний день.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Пожалуйста',
                                nextScene: 'plan_explanation',
                                emotion: 'normal',
                                effect: 'proceed'
                            }
                        ]
                    }
                ]
            },
            
            // ОБЪЯСНЕНИЕ ПЛАНА (общее для всех)
            {
                id: 'plan_explanation',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Я проведу тебя через 4 ключевых этапа онбординга, каждый из которых важен для успешного старта:',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: '1️⃣ **Карта связей** — узнаешь, кто решает какие проблемы в компании\n2️⃣ **Стиль общения** — освоишь тонкости нашей корпоративной культуры\n3️⃣ **Деловые письма** — научишься писать идеальные сообщения\n4️⃣ **KPI и приоритеты** — поймешь, как мы оцениваем эффективность',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Каждый этап — это интерактивный симулятор. Ты будешь решать реальные кейсы, с которыми сталкиваются новички.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Ну что, готов начать наше путешествие по миру NeoCode?',
                        emotion: 'thinking',
                        choices: [
                            {
                                text: 'Да, начинаем обучение!',
                                nextScene: 'start_game',
                                emotion: 'smile',
                                effect: 'start_training'
                            },
                            {
                                text: 'Можно сначала задать вопросы?',
                                nextScene: 'question_selection',
                                emotion: 'thinking',
                                effect: 'ask_questions'
                            }
                        ]
                    }
                ]
            },
            
            // ВЫБОР ВОПРОСОВ (можем задать один или несколько)
            {
                id: 'question_selection',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Конечно! Что тебя интересует? Выбери вопрос, а я с радостью на него отвечу.',
                        emotion: 'smile',
                        choices: [
                            {
                                text: 'Сколько времени займет обучение?',
                                nextScene: 'answer_time',
                                emotion: 'normal',
                                effect: 'question_time'
                            },
                            {
                                text: 'Можно ли будет перепройти модули?',
                                nextScene: 'answer_retry',
                                emotion: 'thinking',
                                effect: 'question_retry'
                            },
                            {
                                text: 'Что делать, если я что-то не пойму?',
                                nextScene: 'answer_help',
                                emotion: 'compassion',
                                effect: 'question_help'
                            },
                            {
                                text: 'Всё понятно, начинаем обучение!',
                                nextScene: 'start_game',
                                emotion: 'smile',
                                effect: 'start_now'
                            }
                        ]
                    }
                ]
            },
            
            // ОТВЕТ 1: Про время
            {
                id: 'answer_time',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Отличный вопрос! Весь онбординг рассчитан на один рабочий день.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Каждый модуль занимает 15-20 минут. Мы также предусмотрели перерывы на кофе и обед.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Но самое главное — не скорость, а понимание. Не торопись, усвой материал качественно!',
                        emotion: 'normal',
                        choices: [
                            {
                                text: 'Спасибо! Ещё вопросы →',
                                nextScene: 'question_selection',
                                emotion: 'smile',
                                effect: 'back_to_questions'
                            },
                            {
                                text: 'Всё ясно, начинаем!',
                                nextScene: 'start_game',
                                emotion: 'smile',
                                effect: 'start_after_answer'
                            }
                        ]
                    }
                ]
            },
            
            // ОТВЕТ 2: Про перепрохождение
            {
                id: 'answer_retry',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Да, конечно! Все модули можно проходить неограниченное количество раз.',
                        emotion: 'normal',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Наша цель — чтобы ты чувствовал себя уверенно, а не ставил рекорды скорости или точности.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Если что-то не получится с первого раза — это нормально! Практика — лучший учитель.',
                        emotion: 'normal',
                        choices: [
                            {
                                text: 'Понятно, ещё вопросы →',
                                nextScene: 'question_selection',
                                emotion: 'smile',
                                effect: 'back_to_questions'
                            },
                            {
                                text: 'Отлично, начинаем обучение!',
                                nextScene: 'start_game',
                                emotion: 'smile',
                                effect: 'start_after_answer'
                            }
                        ]
                    }
                ]
            },
            
            // ОТВЕТ 3: Про помощь
            {
                id: 'answer_help',
                background: 'lobby',
                characters: ['nova'],
                dialogs: [
                    {
                        speaker: 'Nova',
                        text: 'Не переживай! Я здесь именно для того, чтобы помогать.',
                        emotion: 'compassion',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'В каждом модуле есть подсказки. Если что-то будет непонятно — просто нажми кнопку "Помощь", и я объясню подробнее.',
                        emotion: 'smile',
                        choices: null
                    },
                    {
                        speaker: 'Nova',
                        text: 'Помни: задавать вопросы — это не слабость, а признак заинтересованности. Мы это ценим!',
                        emotion: 'normal',
                        choices: [
                            {
                                text: 'Спасибо, ещё вопросы →',
                                nextScene: 'question_selection',
                                emotion: 'smile',
                                effect: 'back_to_questions'
                            },
                            {
                                text: 'Теперь спокоен, начинаем!',
                                nextScene: 'start_game',
                                emotion: 'smile',
                                effect: 'start_after_answer'
                            }
                        ]
                    }
                ]
            }
        ];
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
            // Переходим к игре как запасной вариант
            setTimeout(() => {
                this.startGame();
            }, 1000);
            return;
        }
        
        const { scene, index } = result;
        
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
                const gradients = {
                    'morning': 'linear-gradient(180deg, #0a1a2d 0%, #1a3a5f 100%)',
                    'lobby': 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)'
                };
                bgElement.style.background = gradients[bgName] || gradients['morning'];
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
                
                const emojis = {
                    'nova': '👩‍💼',
                    'teamlead': '👨‍💻',
                    'hr': '👩‍💼',
                    'developer': '👨‍💻'
                };
                img.textContent = emojis[charId] || '👤';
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
            
            setTimeout(() => {
                this.showChoices(dialog.choices);
                this.elements.choicesContainer.classList.add('active');
            }, 300);
        } else {
            this.typeText(dialog.text);
        }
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
        
        if (this.skipMode) {
            this.showTextInstantly(text);
            return;
        }
        
        let i = 0;
        const totalLength = text.length;
        
        const typeCharacter = () => {
            // Простой набор без ускорения
            if (i < totalLength) {
                const char = text.charAt(i);
                this.elements.dialogText.innerHTML += char;
                i++;
            }
            
            // Если текст напечатан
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
        
        // Анимация завершения
        this.elements.dialogText.classList.add('typing-complete');
        this.elements.typingIndicator.style.display = 'none';
        
        // Убираем классы анимации через время
        setTimeout(() => {
            this.elements.dialogText.classList.remove('text-appear', 'typing-complete');
        }, 500);
        
        // Показываем подсказку о клике
        this.showClickHint();
        
        // Авторежим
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
        
        // Добавляем подсказку с номером клавиши
        if (index < 9) {
            button.setAttribute('data-key', index + 1);
            // Добавляем маленький значок с номером клавиши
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
            
            // Анимация нажатия
            button.style.transform = 'scale(0.95)';
            button.style.backgroundColor = 'rgba(0, 210, 255, 0.3)';
            
            setTimeout(() => {
                this.elements.choicesContainer.classList.remove('active');
                
                // Обработка эмоции персонажа
                if (choice.emotion) {
                    this.changeCharacterEmotion('nova', choice.emotion);
                }
                
                // Переход к следующей сцене
                setTimeout(() => {
                    this.loadSceneById(choice.nextScene);
                }, 300);
                
            }, 300);
        });
        
        this.elements.choicesContainer.appendChild(button);
    });
    
    // Анимация появления кнопок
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
    
    // Показываем подсказку о клавишах
    setTimeout(() => {
        this.showKeyHints();
    }, 500);
}
    addChoiceStyles() {
    const style = document.createElement('style');
    style.id = 'choice-styles';
    style.textContent = `
        /* Стили для контейнера выбора */
        #choices {
            pointer-events: auto;
            z-index: 100;
            position: relative;
        }
        
        /* Подсказка над контейнером выбора */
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
        
        /* Стили для кнопок выбора */
        .choice-btn {
            position: relative;
            padding-left: 40px !important; /* Место для бейджа клавиши */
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
        
        /* Анимация для подсказки */
        @keyframes pulse-subtle {
            0%, 100% { opacity: 0.7; }
            50% { opacity: 1; }
        }
        
        /* Стили для окна подтверждения пропуска */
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
        
        /* Стили для индикатора клика */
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
        // Если идет набор текста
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
    // Создаем запись
    const entry = {
        speaker: speaker,
        text: text,
        timestamp: new Date().toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit' 
        })
    };
    
    // Добавляем в историю
    this.dialogHistory.push(entry);
    
    // Если лог открыт, обновляем отображение
    if (this.elements.dialogLog && !this.elements.dialogLog.classList.contains('hidden')) {
        this.updateLogDisplay();
    }
}

// Обновление отображения журнала
updateLogDisplay() {
    if (!this.elements.logContent) return;
    
    // Очищаем контейнер
    this.elements.logContent.innerHTML = '';
    
    // Если история пуста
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
    
    // Показываем все диалоги
    this.dialogHistory.forEach((entry, index) => {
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
            <div style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 5px;
            ">
                <strong style="
                    color: ${entry.speaker === 'Рассказчик' ? '#ffd700' : '#00d2ff'};
                    font-size: 1rem;
                ">${entry.speaker}</strong>
                <span style="
                    color: rgba(255,255,255,0.4);
                    font-size: 0.7rem;
                    font-family: monospace;
                ">${entry.timestamp}</span>
            </div>
            <div style="
                color: white;
                font-size: 0.9rem;
                line-height: 1.4;
                word-break: break-word;
            ">${entry.text}</div>
        `;
        
        this.elements.logContent.appendChild(logEntry);
    });
    
    // Прокручиваем вниз к последнему сообщению
    setTimeout(() => {
        this.elements.logContent.scrollTop = this.elements.logContent.scrollHeight;
    }, 100);
}

// Переключение журнала
toggleDialogLog() {
    if (!this.elements.dialogLog) return;
    
    const isHidden = this.elements.dialogLog.classList.contains('hidden');
    
    if (isHidden) {
        // Открываем журнал
        this.elements.dialogLog.classList.remove('hidden');
        this.updateLogDisplay();
        
        // Блокируем прокрутку основного контента
        document.body.style.overflow = 'hidden';
        
        console.log('📖 Журнал открыт');
    } else {
        // Закрываем журнал
        this.elements.dialogLog.classList.add('hidden');
        
        // Возвращаем прокрутку
        document.body.style.overflow = '';
        
        console.log('📖 Журнал закрыт');
    }
}

// Очистка истории
clearHistory() {
    this.dialogHistory = [];
    if (this.elements.logContent) {
        this.elements.logContent.innerHTML = '';
    }
    console.log('🗑️ История диалогов очищена');
}



// Добавьте этот метод для стилей журнала
addLogStyles() {
    const style = document.createElement('style');
    style.id = 'log-styles';
    style.textContent = `
        /* Основные стили для журнала */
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
        
        /* Когда журнал открыт (убираем hidden) */
        #dialog-log:not(.hidden) {
            right: 0;
        }
        
        /* Когда журнал скрыт */
        #dialog-log.hidden {
            right: -500px;
        }
        
        /* Шапка журнала */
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
        
        /* Контейнер с записями */
        #log-content {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            scrollbar-width: thin;
            scrollbar-color: #00d2ff rgba(255,255,255,0.1);
        }
        
        /* Стилизация скроллбара */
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
        
        /* Анимация появления записи */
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
        
        /* Адаптивность для мобильных */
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
            window.location.href = 'novel-block1.html';
        }, 800);
    }
    
    // ==================== ОБРАБОТЧИКИ СОБЫТИЙ ====================
    
  setupEventListeners() {
    // Клик для продолжения (только если не по выбору и не по меню)
    document.addEventListener('click', (e) => {
        // Проверяем, есть ли активные выборы
        const hasActiveChoices = this.elements.choicesContainer.classList.contains('active') && 
                                this.elements.choicesContainer.children.length > 0;
        
        // Если есть активные выборы
        if (hasActiveChoices) {
            // Если кликнули по кнопке выбора - обрабатываем выбор
            if (e.target.closest('.choice-btn')) {
                return;
            }
            
            // Если кликнули внутри контейнера выбора - игнорируем
            if (e.target.closest('#choices')) {
                return;
            }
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
    
    // Закрытие по клику вне журнала (опционально)
    document.addEventListener('click', (e) => {
        if (this.elements.dialogLog.classList.contains('active')) {
            // Если кликнули не по журналу и не по кнопке лога
            if (!e.target.closest('#dialog-log') && 
                !e.target.closest('#log-btn')) {
                this.toggleDialogLog();
            }
        }
    });
            // Если кликнули вне области выбора - показываем подсказку и игнорируем клик
            this.showChoiceHint();
            console.log('Клик вне области выбора - игнорируем');
            return;
        }
        
        // Если кликнули по элементам управления - не продолжаем
        if (e.target.closest('.dialog-controls') || 
            e.target.closest('.menu-btn') ||
            e.target.closest('#skip-confirm')) {
            return;
        }
        
        // Если открыто меню или журнал - не продолжаем
        if (!this.elements.pauseMenu.classList.contains('hidden') ||
            this.elements.dialogLog.classList.contains('active')) {
            return;
        }
        
        // Показываем анимацию клика
        this.showClickAnimation(e.clientX, e.clientY);
        
        // Продолжаем диалог
        this.nextDialog();
    });
    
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
            this.loadSceneById('morning_street');
            this.togglePauseMenu();
        }
    });
    
    // Журнал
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

// Закрытие по клику вне журнала
document.addEventListener('click', (e) => {
    if (this.elements.dialogLog && !this.elements.dialogLog.classList.contains('hidden')) {
        // Если кликнули не по журналу и не по кнопке лога
        if (!e.target.closest('#dialog-log') && 
            !e.target.closest('#log-btn')) {
            this.toggleDialogLog();
        }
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
    
    // Пропуск
    this.elements.skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        if (this.skipConfirmShown) return;
        
        if (this.skipMode) {
            this.disableSkipMode();
            return;
        }
        
        this.showSkipConfirm();
    });
    
    // Клавиатура
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
}
    
    handleKeyPress(e) {
    // Проверяем, есть ли активные выборы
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
        
        // Для клавиш Escape и других - оставляем обычное поведение
    }
    
    // Обычная обработка клавиш (если нет активных выборов или клавиша не заблокирована)
    if (!this.elements.pauseMenu.classList.contains('hidden') || 
        this.elements.dialogLog.classList.contains('active')) {
        return;
    }
    
    switch(e.key) {
        case 'Enter':
        case ' ':
        case 'Space':
        case 'ArrowRight':
        case 'PageDown':
            e.preventDefault();
            // Дополнительная проверка - если вдруг выборы появились между проверками
            if (hasActiveChoices) return;
            this.showClickAnimation(window.innerWidth / 2, window.innerHeight / 2);
            this.nextDialog();
            break;
            
        case 'Escape':
            e.preventDefault();
            // Если открыто окно подтверждения пропуска
            if (this.skipConfirmShown) {
                this.hideSkipConfirm();
            } else if (!this.elements.pauseMenu.classList.contains('hidden')) {
                this.elements.pauseMenu.classList.toggle('hidden');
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

  // Добавьте метод для экспорта истории (опционально)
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

// Кнопка экспорта (можно добавить в интерфейс)
addExportButton() {
    const statsDiv = document.createElement('div');
    statsDiv.className = 'log-stats';
    
    const count = this.dialogHistory.length;
    statsDiv.innerHTML = `
        <div>Всего записей: <span>${count}</span></div>
        <button class="clear-history-btn" id="clear-history">Очистить</button>
        <button class="clear-history-btn" id="export-history">💾 Экспорт</button>
    `;
    
    this.elements.dialogLog.appendChild(statsDiv);
    
    // Обработчики
    document.getElementById('clear-history')?.addEventListener('click', () => {
        if (confirm('Очистить историю диалогов?')) {
            this.clearHistory();
        }
    });
    
    document.getElementById('export-history')?.addEventListener('click', () => {
        this.exportHistory();
    });
}  
    // ==================== АНИМАЦИИ И ВИЗУАЛЬНЫЕ ЭФФЕКТЫ ====================
    selectChoiceByIndex(index) {
    const choiceButtons = this.elements.choicesContainer.querySelectorAll('.choice-btn');
    
    if (index >= 0 && index < choiceButtons.length) {
        console.log(`🔢 Выбор варианта ${index + 1} по клавише`);
        
        // Визуальный эффект
        const button = choiceButtons[index];
        button.style.transform = 'scale(0.95)';
        button.style.backgroundColor = 'rgba(0, 210, 255, 0.3)';
        button.style.transition = 'all 0.2s ease';
        
        // Добавляем эффект фокуса
        button.style.outline = '3px solid #00d2ff';
        button.style.outlineOffset = '2px';
        
        // Программно вызываем клик
        setTimeout(() => {
            button.click();
        }, 150);
        
        // Убираем эффект фокуса после клика
        setTimeout(() => {
            button.style.outline = 'none';
        }, 500);
    } else {
        // Если неверный индекс, показываем подсказку
        this.showChoiceHint(`Используйте клавиши 1-${choiceButtons.length} для выбора`);
    }
}

// ==================== НОВЫЙ МЕТОД: ПОДСКАЗКА ВЫБОРА ====================

showChoiceHint(customMessage = null) {
    // Удаляем старую подсказку, если есть
    const oldHint = document.querySelector('.choice-hint');
    if (oldHint) oldHint.remove();
    
    // Определяем сообщение
    const message = customMessage || '⚠️ Сначала сделайте выбор';
    
    // Создаем новую подсказку
    const hint = document.createElement('div');
    hint.className = 'choice-hint';
    hint.textContent = message;
    
    // Базовые стили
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
    
    // Добавляем анимацию, если её нет
    if (!document.querySelector('#hint-animation-style')) {
        const style = document.createElement('style');
        style.id = 'hint-animation-style';
        style.textContent = `
            @keyframes hintFade {
                0% { 
                    opacity: 0; 
                    transform: translate(-50%, -30%);
                }
                15% { 
                    opacity: 1; 
                    transform: translate(-50%, -50%);
                }
                85% { 
                    opacity: 1; 
                    transform: translate(-50%, -50%);
                }
                100% { 
                    opacity: 0; 
                    transform: translate(-50%, -70%);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Удаляем подсказку через 2 секунды
    setTimeout(() => {
        if (hint.parentNode) {
            hint.remove();
        }
    }, 2000);
}

// ==================== ДОПОЛНИТЕЛЬНЫЙ МЕТОД: ПОДСВЕТКА КЛАВИШ ====================

showKeyHints() {
    // Показываем подсказку о доступных клавишах при выборе
    const choiceButtons = this.elements.choicesContainer.querySelectorAll('.choice-btn');
    
    if (choiceButtons.length > 0) {
        // Создаем подсказку в углу экрана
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
        
        // Добавляем анимацию
        const animStyle = document.createElement('style');
        animStyle.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(50px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(animStyle);
        
        document.body.appendChild(keyHint);
        
        // Удаляем через 5 секунд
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
        
        const timeDisplay = document.querySelector('.time-display');
        timeDisplay.style.opacity = '0';
        
        setTimeout(() => {
            timeDisplay.style.transition = 'opacity 1s ease';
            timeDisplay.style.opacity = '1';
        }, 1000);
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
                0% {
                    opacity: 0;
                    transform: translateY(10px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes typing-complete {
                0% { 
                    filter: brightness(1.2);
                }
                100% { 
                    filter: brightness(1);
                }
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
        // Открываем меню
        this.elements.pauseMenu.classList.remove('hidden');
        this.elements.pauseMenu.style.display = 'flex';
        this.elements.pauseMenu.style.opacity = '0';
        
        // Плавное появление
        setTimeout(() => {
            this.elements.pauseMenu.style.transition = 'opacity 0.3s ease';
            this.elements.pauseMenu.style.opacity = '1';
        }, 10);
        
        // Останавливаем авторежим на время
        const wasAutoMode = this.autoMode;
        if (wasAutoMode) {
            this.autoMode = false;
            this.elements.autoBtn.classList.remove('active');
        }
        
    } else {
        // Закрываем меню
        this.elements.pauseMenu.style.opacity = '0';
        
        setTimeout(() => {
            this.elements.pauseMenu.classList.add('hidden');
            this.elements.pauseMenu.style.display = 'none';
        }, 300);
    }
}

    // ==================== ВСПОМОГАТЕЛЬНЫЕ МЕТОДЫ ====================
    navigateMenu(direction) {
    const options = this.elements.pauseMenu.querySelectorAll('.pause-option');
    const currentIndex = Array.from(options).findIndex(opt => 
        opt === document.activeElement
    );
    
    let nextIndex;
    if (direction === 'ArrowUp') {
        nextIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
    } else {
        nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
    }
    
    options[nextIndex].focus();
}

showControlsHelp() {
    const helpText = `
Управление клавиатурой:

Основное:
• ПРОБЕЛ, ENTER, →, PageDown - Продолжить диалог
• ESC - Открыть/закрыть меню
• F1 - Показать эту справку

Горячие клавиши:
• Ctrl + A - Включить/выключить авторежим
• Ctrl + S - Включить/выключить режим пропуска
• Ctrl + L - Открыть/закрыть журнал диалогов
• Ctrl + Shift + R - Перезапустить игру

В меню:
• 1 - Продолжить игру
• 2 - Начать заново
• 3 - В главное меню
• ↑/↓ - Навигация по меню
    `;
    
    alert(helpText);
}

toggleClickAnimation() {
    // Можно добавить настройку включения/выключения анимации кликов
    console.log('Переключение анимации кликов');
}

restartGame() {
    this.currentSceneId = null;
    this.currentSceneIndex = 0;
    this.currentDialogIndex = 0;
    this.dialogHistory = [];
    this.elements.logContent.innerHTML = '';
    this.loadSceneById('morning_street');
    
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
            'teamlead': '#36D1DC',
            'hr': '#FF9A9E',
            'developer': '#FFD166'
        };
        
        return colors[charId] || '#667eea';
    }
     // ==================== МЕТОДЫ ДЛЯ SKIP ====================
    
   setupSkipFunctionality() {
    const skipBtn = this.elements.skipBtn;
    
    // Убираем старые обработчики, если есть
    skipBtn.replaceWith(skipBtn.cloneNode(true));
    this.elements.skipBtn = document.getElementById('skip-btn');
    
    // Клик по кнопке SKIP
    this.elements.skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        console.log('🖱️ Клик по кнопке SKIP');
        
        // Если уже в режиме пропуска - выключаем
        if (this.skipMode) {
            this.disableSkipMode();
            return;
        }
        
        // Показываем окно подтверждения (без автоматического пропуска)
        this.showSkipConfirm();
    });
    
    // Убираем обработчики удержания - они больше не нужны
    // Оставляем только для визуального эффекта (опционально)
    this.elements.skipBtn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        // Просто визуальный эффект, без логики удержания
        this.elements.skipBtn.style.transform = 'scale(0.95)';
    });
    
    this.elements.skipBtn.addEventListener('mouseup', () => {
        this.elements.skipBtn.style.transform = 'scale(1)';
    });
    
    this.elements.skipBtn.addEventListener('mouseleave', () => {
        this.elements.skipBtn.style.transform = 'scale(1)';
    });
    
    // Кнопки в окне подтверждения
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
    
    // Закрытие по клику вне окна (на затемненную область)
    if (this.elements.skipConfirm) {
        this.elements.skipConfirm.addEventListener('click', (e) => {
            if (e.target === this.elements.skipConfirm) {
                this.hideSkipConfirm();
            }
        });
    }
    
    // Закрытие по Escape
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
    
    // Показываем окно
    this.elements.skipConfirm.classList.remove('hidden');
    
    // Добавляем класс active для анимации появления
    setTimeout(() => {
        this.elements.skipConfirm.classList.add('active');
    }, 10);
    
    // Блокируем скролл и взаимодействие с основным контентом
    document.body.style.overflow = 'hidden';
    
    // Делаем затемнение кликабельным
    this.elements.skipConfirm.style.pointerEvents = 'auto';
    
    // Отключаем авторежим, если был включен
    if (this.autoMode) {
        this.autoMode = false;
        this.elements.autoBtn.classList.remove('active');
    }
    
    // Ставим на паузу авто-продолжение
    if (this.typingInterval) {
        clearInterval(this.typingInterval);
        this.typingInterval = null;
    }
}
    
hideSkipConfirm() {
    console.log('📦 Скрываем окно подтверждения');
    
    this.skipConfirmShown = false;
    
    // Убираем класс active для анимации скрытия
    this.elements.skipConfirm.classList.remove('active');
    
    // Возвращаем скролл
    document.body.style.overflow = '';
    
    // Скрываем окно после анимации
    setTimeout(() => {
        this.elements.skipConfirm.classList.add('hidden');
    }, 300);
}
    
    confirmSkip() {
    console.log('✅ Пропуск подтвержден');
    
    // Скрываем окно подтверждения
    this.hideSkipConfirm();
    
    // Включаем режим пропуска
    this.enableSkipMode();
    
    // Пропускаем все диалоги до начала игры
    this.skipToGameStart();
}
    
    enableSkipMode() {
    console.log('⏩ Включаем режим пропуска');
    
    this.skipMode = true;
    this.elements.skipBtn.classList.add('active');
    
    // Останавливаем текущую анимацию печати
    this.stopCurrentAnimation();
    
    // Если есть активный диалог, показываем его текст мгновенно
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
    
    // Сбрасываем прогресс
    if (this.elements.skipProgress) {
        this.elements.skipProgress.style.width = '0%';
    }
}
    
    skipToGameStart() {
    console.log('🚀 Быстрый переход к началу игры...');
    
    // Показываем анимацию перехода
    const container = document.querySelector('.novel-container');
    if (container) {
        container.style.transition = 'opacity 0.5s ease';
        container.style.opacity = '0';
    }
    
    // Переходим к игре
    setTimeout(() => {
        this.startGame();
    }, 500);
}
    // ==================== УДЕРЖАНИЕ КНОПКИ ====================
    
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
            this.elements.skipProgress.style.width = '0%';
            console.log('❌ Удержание отменено');
        }
    }
}
