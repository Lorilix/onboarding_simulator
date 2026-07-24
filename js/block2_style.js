window.addEventListener('load', () => {
    console.log('=== БЛОК 2: СТИЛЬ ОБЩЕНИЯ ===');
    
    try {
        const game = new StyleCommunicationBlock();
        window.game = game;
        console.log('✅ Блок 2 успешно запущен!');
    } catch (error) {
        console.error('❌ Ошибка запуска:', error);
    }
});

class StyleCommunicationBlock {
    constructor() {
 this.currentSceneId = null;
        this.currentSceneIndex = 0;
        this.currentDialogIndex = 0;
        this.characterTimeout = null;
        this.isTyping = false;
        this.autoMode = false;
        this.skipMode = false;
        this.dialogSpeed = 30;
        this.dialogTimeout = null;
        this.dialogHistory = [];
        this.typingInterval = null;
        this.skipHoldTimer = null;
        this.skipHoldDuration = 2000;
        this.skipHoldStart = 0;
        this.skipConfirmShown = false;
        this.loadingScene = false;
        this.isTransitioning = false;
this.choiceTimeout = null;
this.autoChoiceTimeout = null;
this.waitingForChoice = false;

    // === СИСТЕМА ОТНОШЕНИЙ ===
        this.relations = {
            timlid: { name: "Максим", value: 0, color: "#ff9f43" },
            hr: { name: "София", value: 0, color: "#ff6b6b" },
            sysadmin: { name: "Лёша", value: 0, color: "#54a0ff" },
            senior_dev: { name: "Катя", value: 0, color: "#00d2b5" },
        };
  this.stats = {
            correct: 0,
            total: 0,
            hints: 0,
        };
        // Загружаем отношения из localStorage
        this.loadProgress();

        
      

        this.images = {
            backgrounds: {
                office: "assets/backgrounds/office.webp",
                lobby: "assets/backgrounds/lobby.webp",
            },
            characters: {
                nova: {
                    normal: "assets/characters/nova-normal.png",
                    smile: "assets/characters/nova-smile.png",
                    thinking: "assets/characters/nova-thinking.png",
                    laugh: "assets/characters/nova-laugh.png",
                    compassion: "assets/characters/nova-compassion.png",
                },
                timlid: {
                    normal: "assets/characters/timlid-normal.png",
                    smile: "assets/characters/timlid-smile.png",
                    angry: "assets/characters/timlid-angry.png",
                    thinking: "assets/characters/timlid-thinking.png",
                    approving: "assets/characters/timlid-approving.png",
                },
                hr: {
                    normal: "assets/characters/hr-normal.png",
                    happy: "assets/characters/hr-happy.png",
                    upset: "assets/characters/hr-upset.png",
                    surprise: "assets/characters/hr-surprise.png",
                    concerned: "assets/characters/hr-concerned.png",
                },
                sysadmin: {
                    normal: "assets/characters/sysadmin-normal.png",
                    smile: "assets/characters/sysadmin-smile.png",
                    annoyed: "assets/characters/sysadmin-annoyed.png",
                    surprise: "assets/characters/sysadmin-surprise.png",
                    tired: "assets/characters/sysadmin-tired.png",
                },
                senior_dev: {
                    normal: "assets/characters/senior_dev-normal.png",
                    smile: "assets/characters/senior_dev-smile.png",
                    disappointed: "assets/characters/senior_dev-disappointed.png",
                    thinking: "assets/characters/senior_dev-thinking.png",
                    excited: "assets/characters/senior_dev-excited.png",
                },
            },
        };

        this.elements = {
            background: document.getElementById("background"),
            charactersContainer: document.querySelector(".characters"),
            speakerName: document.getElementById("speaker-name"),
            dialogText: document.querySelector(".text-content"),
            typingIndicator: document.querySelector(".text-typing-indicator"),
            choicesContainer: document.getElementById("choices"),
            pauseMenu: document.getElementById("pause-menu"),
            dialogLog: document.getElementById("dialog-log"),
            logContent: document.getElementById("log-content"),
            menuBtn: document.getElementById("menu-btn"),
            continueBtn: document.getElementById("continue-btn"),
            mainmenuBtn: document.getElementById("mainmenu-btn"),
            restartBtn: document.getElementById("restart-btn"),
            closeLog: document.getElementById("close-log"),
            logBtn: document.getElementById("log-btn"),
            skipBtn: document.getElementById("skip-btn"),
            autoBtn: document.getElementById("auto-btn"),
            settingsBtn: document.getElementById("settings-btn"),
            relationsPanel: document.getElementById("relations-panel"),
            skipConfirm: document.getElementById("skip-confirm"),
            skipYes: document.getElementById("skip-yes"),
            skipNo: document.getElementById("skip-no"),
            skipProgress: document.getElementById("skip-progress"),
            hintBtn: document.getElementById("hint-btn"),
            hintModal: document.getElementById("hint-modal"),
            closeHint: document.getElementById("close-hint"),
        };

        // Создаём сценарий
        this.story = this.createStory();
        
        // Инициализация
        this.init();
    }

loadProgress() {
    const saved = localStorage.getItem("neocode_save");
    if (!saved) {
        console.log("📀 Сохранений не найдено, начинаем новую игру");
        return false;
    }

    try {
        const saveData = JSON.parse(saved);
        console.log("📀 Найдено сохранение:", saveData);

        // Восстанавливаем отношения
        if (saveData.relations) {
            Object.keys(saveData.relations).forEach((key) => {
                if (this.relations[key]) {
                    this.relations[key].value = saveData.relations[key].value;
                    console.log(`📀 Восстановлены отношения ${key}: ${this.relations[key].value}`);
                }
            });
        }

        // Восстанавливаем статистику
        if (saveData.stats) {
            this.stats = saveData.stats;
            console.log("📀 Восстановлена статистика:", this.stats);
        }

        // Восстанавливаем историю диалогов
        if (saveData.dialogHistory) {
            this.dialogHistory = saveData.dialogHistory;
            console.log(`📀 Восстановлена история: ${this.dialogHistory.length} записей`);
        }

        // ===== ВАЖНО: Восстанавливаем позицию в сюжете =====
        if (saveData.lastSceneId) {
            this.currentSceneId = saveData.lastSceneId;
            this.currentDialogIndex = saveData.lastDialogIndex || 0;
            
            // Находим индекс сцены
            const sceneIndex = this.story.findIndex(s => s.id === saveData.lastSceneId);
            if (sceneIndex !== -1) {
                this.currentSceneIndex = sceneIndex;
                console.log(`📍 Восстановлена сцена: ${saveData.lastSceneId}, диалог ${this.currentDialogIndex}`);
            } else {
                console.warn(`⚠️ Сцена ${saveData.lastSceneId} не найдена, начинаем с intro`);
                this.currentSceneId = "intro";
                this.currentSceneIndex = 0;
                this.currentDialogIndex = 0;
            }
        } else {
            console.log("🔄 Сохранённой сцены нет, начинаем с intro");
            this.currentSceneId = "intro";
            this.currentSceneIndex = 0;
            this.currentDialogIndex = 0;
        }

        console.log("📀 Прогресс загружен из localStorage");
        return true;
    } catch (e) {
        console.error("❌ Ошибка загрузки сохранения:", e);
        return false;
    }
}

    saveProgress() {
        const saveData = {
            relations: this.relations,
            stats: this.stats,
            dialogHistory: this.dialogHistory,
            lastBlock: "style_communication",
            lastSceneId: this.currentSceneId,
            lastDialogIndex: this.currentDialogIndex,
            timestamp: Date.now(),
            version: "1.0",
        };
       localStorage.setItem("neocode_save", JSON.stringify(saveData));
    console.log(`💾 Прогресс сохранён: сцена "${this.currentSceneId}"`);
    this.showSaveIndicator();
    }

    showSaveIndicator() {
        const indicator = document.createElement("div");
        indicator.textContent = "💾 Сохранено";
        indicator.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(0,0,0,0.7);
            color: #00ff88;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 12px;
            z-index: 9999;
            animation: fadeOut 1.5s ease forwards;
        `;
        document.body.appendChild(indicator);
        setTimeout(() => {
            if (indicator.parentNode) indicator.remove();
        }, 1500);
    }

    init() {
        console.log('💬 Блок "Стиль общения" инициализирован');
        this.addStyles();
        this.addAnimationsStyles();
        this.addChoiceStyles();
        this.addLogStyles();
        this.setupHintSystem();
        this.preloadImages();
        this.loadSceneById("comm_intro");
        this.setupEventListeners();
        this.updateRelationsDisplay();
        this.showInitialAnimations();
          const hasSave = this.loadProgress();
    
    if (hasSave && this.currentSceneId) {
        // Если есть сохранение — загружаем сохранённую сцену
        console.log(`🔄 Загружаем сохранённую сцену: ${this.currentSceneId}, диалог ${this.currentDialogIndex}`);
        this.loadSceneById(this.currentSceneId);
    } else {
        // Иначе начинаем с intro
        console.log("🔄 Начинаем с intro");
        this.loadSceneById("intro"); }
    }

    setupHintSystem() {
        const hintBtn = document.getElementById("hint-btn");
        const hintModal = document.getElementById("hint-modal");
        const closeHint = document.getElementById("close-hint");

        if (hintBtn && hintModal) {
            hintBtn.addEventListener("click", () => {
                hintModal.classList.remove("hidden");
            });
        }

        if (closeHint && hintModal) {
            closeHint.addEventListener("click", () => {
                hintModal.classList.add("hidden");
            });
        }

        if (hintModal) {
            hintModal.addEventListener("click", (e) => {
                if (e.target === hintModal) {
                    hintModal.classList.add("hidden");
                }
            });
        }
    }

    updateRelation(characterId, change, reason = "") {
        if (!this.relations[characterId]) return;
        const oldValue = this.relations[characterId].value;
        let newValue = oldValue + change;
        newValue = Math.max(-50, Math.min(100, newValue));
        this.relations[characterId].value = newValue;
        console.log(`❤️ ${this.relations[characterId].name}: ${oldValue} → ${newValue} (${change > 0 ? "+" : ""}${change})`);
        this.updateRelationsDisplay();
        this.saveProgress();
    }

    updateRelationsDisplay() {
        const panel = this.elements.relationsPanel;
        if (!panel) return;
        Object.keys(this.relations).forEach((charId) => {
            const rel = this.relations[charId];
            const item = panel.querySelector(`.relation-item[data-character="${charId}"]`);
            if (!item) return;
            const fill = item.querySelector(".relation-fill");
            const valueSpan = item.querySelector(".relation-value");
            let widthPercent = 0;
            if (rel.value <= -50) widthPercent = 0;
            else if (rel.value >= 100) widthPercent = 100;
            else widthPercent = ((rel.value + 50) / 150) * 100;
            fill.style.width = `${widthPercent}%`;
            if (rel.value >= 50) fill.style.background = "linear-gradient(90deg, #00ff88, #00ffaa)";
            else if (rel.value >= 20) fill.style.background = "linear-gradient(90deg, #00d2ff, #3a7bd5)";
            else if (rel.value >= 0) fill.style.background = "linear-gradient(90deg, #ffd700, #ffaa00)";
            else fill.style.background = "linear-gradient(90deg, #ff6b6b, #ff4757)";
            valueSpan.textContent = rel.value > 0 ? `+${rel.value}` : rel.value;
            valueSpan.style.color = rel.value >= 0 ? "#00ff88" : "#ff6b6b";
        });
    }

    changeCharacterEmotion(characterId, emotion) {
        const character = document.getElementById(`character-${characterId}`);
        if (!character) return;
        const img = character.querySelector("img");
        if (!img) return;
        if (img.dataset.currentEmotion === emotion) return;
        const newSrc = this.images.characters[characterId]?.[emotion];
        if (!newSrc) return;
        img.style.transition = "opacity 0.2s ease";
        img.style.opacity = "0";
        setTimeout(() => {
            img.src = newSrc;
            img.dataset.currentEmotion = emotion;
            setTimeout(() => {
                img.style.opacity = "1";
            }, 50);
        }, 150);
    }

    // === СЮЖЕТ ===

   createStory() {
    return [
        // === ВСТУПЛЕНИЕ ===
        {
            id: "comm_intro",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Добро пожаловать во второй блок — 'Стиль общения'!",
                    emotion: "smile",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Здесь ты узнаешь, как правильно общаться в рабочих ситуациях. Каждый персонаж ценит разный стиль коммуникации.",
                    emotion: "normal",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Готов? Поехали!",
                    emotion: "smile",
                    choices: [
                        { text: "Начинаем!", nextScene: "task_comm_1", emotion: "smile" },
                    ],
                },
            ],
        },

        // ==================== ЗАДАНИЕ 1: Ошибка в пулл-реквесте ====================
        {
            id: "task_comm_1",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: ты нашёл ошибку в пулл-реквесте коллеги.",
                    emotion: "thinking",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Как ты сообщишь об этом?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "❌ Ты дурак? Это же элементарно!", 
                            nextScene: "task_comm_1_result_bad",
                            effects: [
                                { character: "timlid", change: -15, reason: "Агрессия" },
                                { character: "hr", change: -15, reason: "Грубость" },
                                { character: "sysadmin", change: -10, reason: "Эмоциональность" },
                                { character: "senior_dev", change: -15, reason: "Агрессия" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "📝 У тебя тут ошибка. Исправь.", 
                            nextScene: "task_comm_1_result_neutral",
                            effects: [
                                { character: "timlid", change: 5, reason: "Краткость" },
                                { character: "hr", change: 0, reason: "Нет тепла" },
                                { character: "sysadmin", change: 10, reason: "По делу" },
                                { character: "senior_dev", change: 5, reason: "Фактично" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "🤝 Слушай, я тут заметил неточность. Может, вместе посмотрим?", 
                            nextScene: "task_comm_1_result_good",
                            effects: [
                                { character: "timlid", change: 15, reason: "Конструктив" },
                                { character: "hr", change: 15, reason: "Поддержка" },
                                { character: "sysadmin", change: 10, reason: "Кратко" },
                                { character: "senior_dev", change: 15, reason: "Диалог" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "🙏 Извини, что беспокою, но кажется, тут баг...", 
                            nextScene: "task_comm_1_result_neutral2",
                            effects: [
                                { character: "timlid", change: 5, reason: "Извинения (не любит)" },
                                { character: "hr", change: 10, reason: "Вежливость" },
                                { character: "sysadmin", change: 0, reason: "Нейтрально" },
                                { character: "senior_dev", change: 5, reason: "Вежливо" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 1 ===
{
    id: "task_comm_1_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Отличный выбор! Ты указал на ошибку, не задевая коллегу. Максим оценил конструктивность, София — поддержку, Лёша — краткость, Катя — диалог.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_2" }],
        },
    ],
},
{
    id: "task_comm_1_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Агрессия только испортит отношения. Все персонажи негативно оценили такой подход.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_2" }],
        },
    ],
},
{
    id: "task_comm_1_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Формально правильно, но можно было добрее. Лёша оценил краткость, остальные нейтрально.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_2" }],
        },
    ],
},
{
    id: "task_comm_1_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Извиняться не за что — ты помогаешь коллеге. София оценила вежливость, но Максим не любит извинения.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_2" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 2: Не успеваю к дедлайну ====================
        {
            id: "task_comm_2",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: понимаешь, что не успеваешь сделать задачу к дедлайну.",
                    emotion: "compassion",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Как поступишь?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "😶 Молчать и надеяться, что успею", 
                            nextScene: "task_comm_2_result_bad",
                            effects: [
                                { character: "timlid", change: -10, reason: "Пассивность" },
                                { character: "hr", change: -5, reason: "Скрытность" },
                                { character: "sysadmin", change: -5, reason: "Молчание" },
                                { character: "senior_dev", change: -10, reason: "Пассивность" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "😰 Написать в общий чат: 'Я не успеваю, помогите!'", 
                            nextScene: "task_comm_2_result_neutral",
                            effects: [
                                { character: "timlid", change: -5, reason: "Паника" },
                                { character: "hr", change: 5, reason: "Зовёт на помощь" },
                                { character: "sysadmin", change: -10, reason: "Эмоционально" },
                                { character: "senior_dev", change: 0, reason: "Нейтрально" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "💼 Подойти к тимлиду: 'Максим, я не успеваю. Давайте обсудим перепланировку.'", 
                            nextScene: "task_comm_2_result_good",
                            effects: [
                                { character: "timlid", change: 15, reason: "Проактивность" },
                                { character: "hr", change: 10, reason: "Коммуникация" },
                                { character: "sysadmin", change: 10, reason: "По делу" },
                                { character: "senior_dev", change: 10, reason: "Конструктив" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "🙇 Написать в личку: 'Извините, я подвёл команду...'", 
                            nextScene: "task_comm_2_result_neutral2",
                            effects: [
                                { character: "timlid", change: 0, reason: "Извинения" },
                                { character: "hr", change: 10, reason: "Эмпатия" },
                                { character: "sysadmin", change: -5, reason: "Многословно" },
                                { character: "senior_dev", change: 5, reason: "Жалеет" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 2 ===
{
    id: "task_comm_2_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Отлично! Проактивный подход — лучший способ решения проблем. Все персонажи оценили конструктивность.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_3" }],
        },
    ],
},
{
    id: "task_comm_2_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Молчание только усугубит ситуацию. Нужно сообщать о проблемах заранее.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_3" }],
        },
    ],
},
{
    id: "task_comm_2_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Паника в общем чате — не лучший вариант. Лучше обратиться к тимлиду напрямую.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_3" }],
        },
    ],
},
{
    id: "task_comm_2_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Извинения без предложения решения не помогают. София оценила вежливость, но Максим не любит извинения.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_3" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 3: Предложение улучшения ====================
        {
            id: "task_comm_3",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: видишь, что процесс можно оптимизировать.",
                    emotion: "smile",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Как предложить улучшение?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "😤 'Всё у нас тут неправильно, надо менять!'", 
                            nextScene: "task_comm_3_result_bad",
                            effects: [
                                { character: "timlid", change: -10, reason: "Агрессия" },
                                { character: "hr", change: -10, reason: "Грубость" },
                                { character: "sysadmin", change: -5, reason: "Эмоции" },
                                { character: "senior_dev", change: -5, reason: "Неконструктивно" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "🤔 'Можно попробовать сделать так...'", 
                            nextScene: "task_comm_3_result_neutral",
                            effects: [
                                { character: "timlid", change: 5, reason: "Идея есть" },
                                { character: "hr", change: 5, reason: "Мягко" },
                                { character: "sysadmin", change: 5, reason: "Кратко" },
                                { character: "senior_dev", change: 10, reason: "Аргументация" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "📊 'Я заметил, что на этапе X теряется время. Давайте обсудим на встрече.'", 
                            nextScene: "task_comm_3_result_good",
                            effects: [
                                { character: "timlid", change: 15, reason: "Конструктив" },
                                { character: "hr", change: 10, reason: "Уважение" },
                                { character: "sysadmin", change: 15, reason: "Чётко" },
                                { character: "senior_dev", change: 15, reason: "Аргументы" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "😟 'Не знаю, может, это глупо, но...'", 
                            nextScene: "task_comm_3_result_neutral2",
                            effects: [
                                { character: "timlid", change: 0, reason: "Неуверенность" },
                                { character: "hr", change: 10, reason: "Скромность" },
                                { character: "sysadmin", change: 0, reason: "Нейтрально" },
                                { character: "senior_dev", change: 5, reason: "Идея есть" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 3 ===
{
    id: "task_comm_3_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Превосходно! Конструктивное предложение с конкретикой — лучший способ внедрить изменения.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_4" }],
        },
    ],
},
{
    id: "task_comm_3_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Агрессивная критика без предложений никому не поможет.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_4" }],
        },
    ],
},
{
    id: "task_comm_3_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Хорошее начало, но не хватает конкретики. Катя оценила идею, остальные нейтрально.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_4" }],
        },
    ],
},
{
    id: "task_comm_3_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Неуверенность не помогает донести идею. София оценила скромность, но Лёша не любит сомнения.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_4" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 4: Критика на ревью ====================
        {
            id: "task_comm_4",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: твой код раскритиковали на ревью.",
                    emotion: "thinking",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Твои действия?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "🤬 'Сам ты так пишешь!'", 
                            nextScene: "task_comm_4_result_bad",
                            effects: [
                                { character: "timlid", change: -15, reason: "Агрессия" },
                                { character: "hr", change: -15, reason: "Грубость" },
                                { character: "sysadmin", change: -10, reason: "Эмоции" },
                                { character: "senior_dev", change: -15, reason: "Агрессия" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "👍 'Понял, спасибо, исправлю.'", 
                            nextScene: "task_comm_4_result_neutral",
                            effects: [
                                { character: "timlid", change: 10, reason: "Принятие" },
                                { character: "hr", change: 5, reason: "Вежливо" },
                                { character: "sysadmin", change: 5, reason: "Кратко" },
                                { character: "senior_dev", change: 10, reason: "Уважение" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "💬 'А почему ты считаешь, что так лучше? Давай разберёмся.'", 
                            nextScene: "task_comm_4_result_good",
                            effects: [
                                { character: "timlid", change: 10, reason: "Диалог" },
                                { character: "hr", change: 10, reason: "Уважение" },
                                { character: "sysadmin", change: 5, reason: "По делу" },
                                { character: "senior_dev", change: 15, reason: "Диалог" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "😤 Молча исправить, но обидеться", 
                            nextScene: "task_comm_4_result_neutral2",
                            effects: [
                                { character: "timlid", change: -5, reason: "Скрытность" },
                                { character: "hr", change: -5, reason: "Обида" },
                                { character: "sysadmin", change: -5, reason: "Молчание" },
                                { character: "senior_dev", change: -5, reason: "Пассивность" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 4 ===
{
    id: "task_comm_4_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Отлично! Конструктивный диалог помогает расти. Катя особенно оценила желание разобраться.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_5" }],
        },
    ],
},
{
    id: "task_comm_4_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Агрессия в ответ на критику — худший вариант. Все персонажи негативно отреагировали.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_5" }],
        },
    ],
},
{
    id: "task_comm_4_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Принятие критики — это хорошо, но без диалога ты не поймёшь, как улучшить код.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_5" }],
        },
    ],
},
{
    id: "task_comm_4_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Обида без диалога только ухудшит отношения. Нужно учиться принимать обратную связь.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_5" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 5: Помощь стажёру ====================
        {
            id: "task_comm_5",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: к тебе подходит стажёр с вопросом, который уже объясняли.",
                    emotion: "smile",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Как отреагируешь?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "😠 'Я же тебе уже объяснял!'", 
                            nextScene: "task_comm_5_result_bad",
                            effects: [
                                { character: "timlid", change: -10, reason: "Раздражение" },
                                { character: "hr", change: -15, reason: "Нетерпимость" },
                                { character: "sysadmin", change: -10, reason: "Эмоции" },
                                { character: "senior_dev", change: -10, reason: "Нетерпение" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "📚 'Давай ещё раз покажу. Записывай, чтобы не забыть.'", 
                            nextScene: "task_comm_5_result_good",
                            effects: [
                                { character: "timlid", change: 10, reason: "Наставничество" },
                                { character: "hr", change: 15, reason: "Поддержка" },
                                { character: "sysadmin", change: 10, reason: "По делу" },
                                { character: "senior_dev", change: 15, reason: "Терпение" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "🔍 'Поищи в документации.'", 
                            nextScene: "task_comm_5_result_neutral",
                            effects: [
                                { character: "timlid", change: 5, reason: "Самостоятельность" },
                                { character: "hr", change: -5, reason: "Холодность" },
                                { character: "sysadmin", change: 10, reason: "Кратко" },
                                { character: "senior_dev", change: 5, reason: "Фактично" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "⏰ 'Ой, извини, я сейчас занят. Приходи позже.'", 
                            nextScene: "task_comm_5_result_neutral2",
                            effects: [
                                { character: "timlid", change: 0, reason: "Нейтрально" },
                                { character: "hr", change: 5, reason: "Вежливый отказ" },
                                { character: "sysadmin", change: -5, reason: "Отказ" },
                                { character: "senior_dev", change: 0, reason: "Нейтрально" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 5 ===
{
    id: "task_comm_5_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Великолепно! Терпение и желание помочь — лучшие качества наставника. София и Катя в восторге!",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_6" }],
        },
    ],
},
{
    id: "task_comm_5_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Раздражение оттолкнёт новичка. Нужно быть терпеливее.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_6" }],
        },
    ],
},
{
    id: "task_comm_5_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Отправить в документацию — формально правильно, но стажёр мог рассчитывать на большее участие.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_6" }],
        },
    ],
},
{
    id: "task_comm_5_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Вежливый отказ — не лучший вариант. Постарайся найти время помочь.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_6" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 6: Обратная связь руководителю ====================
        {
            id: "task_comm_6",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: у тебя есть идея, как улучшить командные встречи.",
                    emotion: "thinking",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Как поступишь?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "🤐 Молчать, потому что 'меня не спросят'", 
                            nextScene: "task_comm_6_result_bad",
                            effects: [
                                { character: "timlid", change: -10, reason: "Пассивность" },
                                { character: "hr", change: -5, reason: "Молчание" },
                                { character: "sysadmin", change: -5, reason: "Молчание" },
                                { character: "senior_dev", change: -5, reason: "Пассивность" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "📢 Написать в общий чат: 'Давайте изменим формат встреч'", 
                            nextScene: "task_comm_6_result_neutral",
                            effects: [
                                { character: "timlid", change: 5, reason: "Инициатива" },
                                { character: "hr", change: 5, reason: "Обсуждение" },
                                { character: "sysadmin", change: -5, reason: "Шум" },
                                { character: "senior_dev", change: 5, reason: "Идея" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "📝 Подготовить краткое предложение и обсудить с тимлидом на 1-1", 
                            nextScene: "task_comm_6_result_good",
                            effects: [
                                { character: "timlid", change: 15, reason: "Подготовлен" },
                                { character: "hr", change: 10, reason: "Уважение" },
                                { character: "sysadmin", change: 10, reason: "Кратко" },
                                { character: "senior_dev", change: 10, reason: "Аргументы" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "💬 Написать в личку Максиму: 'Может, попробуем по-другому?'", 
                            nextScene: "task_comm_6_result_neutral2",
                            effects: [
                                { character: "timlid", change: 10, reason: "Лично" },
                                { character: "hr", change: 5, reason: "Тактично" },
                                { character: "sysadmin", change: 5, reason: "Кратко" },
                                { character: "senior_dev", change: 5, reason: "Идея" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 6 ===
{
    id: "task_comm_6_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Профессионально! Подготовленное предложение и личное обсуждение — лучший способ донести идею.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_7" }],
        },
    ],
},
{
    id: "task_comm_6_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Молчание не поможет улучшить процессы. Нужно делиться идеями.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_7" }],
        },
    ],
},
{
    id: "task_comm_6_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Общий чат — не лучшее место для серьёзных предложений. Лучше подготовиться и обсудить лично.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_7" }],
        },
    ],
},
{
    id: "task_comm_6_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Хорошо, что не промолчал, но лучше подготовить конкретное предложение.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_7" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 7: Конфликт с коллегой ====================
        {
            id: "task_comm_7",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: коллега в общем чате резко высказался о твоём коде.",
                    emotion: "compassion",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Как ответишь?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "🤬 Ответить так же резко", 
                            nextScene: "task_comm_7_result_bad",
                            effects: [
                                { character: "timlid", change: -15, reason: "Агрессия" },
                                { character: "hr", change: -15, reason: "Грубость" },
                                { character: "sysadmin", change: -10, reason: "Эмоции" },
                                { character: "senior_dev", change: -15, reason: "Агрессия" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "💬 Написать в личку: 'Давай обсудим конструктивно, что не так?'", 
                            nextScene: "task_comm_7_result_good",
                            effects: [
                                { character: "timlid", change: 15, reason: "Диалог" },
                                { character: "hr", change: 15, reason: "Эмпатия" },
                                { character: "sysadmin", change: 10, reason: "По делу" },
                                { character: "senior_dev", change: 15, reason: "Конструктив" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "😤 Промолчать и обидеться", 
                            nextScene: "task_comm_7_result_neutral",
                            effects: [
                                { character: "timlid", change: -5, reason: "Пассивность" },
                                { character: "hr", change: -5, reason: "Обида" },
                                { character: "sysadmin", change: -5, reason: "Молчание" },
                                { character: "senior_dev", change: -5, reason: "Пассивность" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "🙏 'Спасибо за обратную связь, учту'", 
                            nextScene: "task_comm_7_result_neutral2",
                            effects: [
                                { character: "timlid", change: 10, reason: "Сдержанность" },
                                { character: "hr", change: 10, reason: "Вежливость" },
                                { character: "sysadmin", change: 5, reason: "Кратко" },
                                { character: "senior_dev", change: 10, reason: "Уважение" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 7 ===
{
    id: "task_comm_7_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Идеально! Деэскалация конфликта и переход в конструктивное русло — лучший подход.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_8" }],
        },
    ],
},
{
    id: "task_comm_7_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Агрессия в ответ на агрессию только разожжёт конфликт. Все персонажи негативно оценили такой подход.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_8" }],
        },
    ],
},
{
    id: "task_comm_7_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Молчание и обида не решат проблему. Нужно обсуждать конфликты конструктивно.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_8" }],
        },
    ],
},
{
    id: "task_comm_7_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Дипломатично, но ты не выяснил причину критики. Попробуй обсудить в личном диалоге.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_8" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 8: Запрос помощи ====================
        {
            id: "task_comm_8",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: не можешь разобраться с технической проблемой уже несколько часов.",
                    emotion: "thinking",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Что сделаешь?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "😖 Продолжать мучиться самому", 
                            nextScene: "task_comm_8_result_bad",
                            effects: [
                                { character: "timlid", change: -10, reason: "Неэффективно" },
                                { character: "hr", change: -5, reason: "Скрытность" },
                                { character: "sysadmin", change: -5, reason: "Молчание" },
                                { character: "senior_dev", change: -10, reason: "Пассивность" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "🚨 Написать в чат: 'Срочно нужна помощь!!!'", 
                            nextScene: "task_comm_8_result_neutral",
                            effects: [
                                { character: "timlid", change: -5, reason: "Паника" },
                                { character: "hr", change: 5, reason: "Зовёт" },
                                { character: "sysadmin", change: -10, reason: "Эмоции" },
                                { character: "senior_dev", change: 0, reason: "Нейтрально" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "💡 Подойти к наставнику: 'Привет, я застрял на моменте X. Можешь подсказать, в какую сторону копать?'", 
                            nextScene: "task_comm_8_result_good",
                            effects: [
                                { character: "timlid", change: 10, reason: "Проактивность" },
                                { character: "hr", change: 10, reason: "Коммуникация" },
                                { character: "sysadmin", change: 15, reason: "Конкретно" },
                                { character: "senior_dev", change: 15, reason: "Уважение" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "📝 Написать в личку: 'Извините, что отвлекаю, но вы не могли бы помочь?'", 
                            nextScene: "task_comm_8_result_neutral2",
                            effects: [
                                { character: "timlid", change: 5, reason: "Извинения" },
                                { character: "hr", change: 10, reason: "Вежливость" },
                                { character: "sysadmin", change: 5, reason: "Конкретно" },
                                { character: "senior_dev", change: 10, reason: "Уважение" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 8 ===
{
    id: "task_comm_8_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Отлично! Конструктивный запрос помощи — признак профессионализма. Лёша и Катя особенно оценили конкретику.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_9" }],
        },
    ],
},
{
    id: "task_comm_8_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Мучиться в одиночку — неэффективно. Нужно уметь просить о помощи.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_9" }],
        },
    ],
},
{
    id: "task_comm_8_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Паника в общем чате создаёт ненужный шум. Лучше обратиться к конкретному человеку.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_9" }],
        },
    ],
},
{
    id: "task_comm_8_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Вежливо, но извиняться не за что. Лучше сразу сформулировать, в чём проблема.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_9" }],
        },
    ],
},
        // ==================== ЗАДАНИЕ 9: Признание ошибки ====================
        {
            id: "task_comm_9",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Ситуация: ты случайно сломал сборку проекта.",
                    emotion: "compassion",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Твои действия?",
                    emotion: "thinking",
                    choices: [
                        { 
                            text: "🤫 Молчать, надеясь, что никто не заметит", 
                            nextScene: "task_comm_9_result_bad",
                            effects: [
                                { character: "timlid", change: -15, reason: "Скрытность" },
                                { character: "hr", change: -15, reason: "Недоверие" },
                                { character: "sysadmin", change: -10, reason: "Молчание" },
                                { character: "senior_dev", change: -15, reason: "Пассивность" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "📢 Написать в чат: 'Я сломал сборку, сейчас чиним!'", 
                            nextScene: "task_comm_9_result_good",
                            effects: [
                                { character: "timlid", change: 15, reason: "Честность" },
                                { character: "hr", change: 10, reason: "Открытость" },
                                { character: "sysadmin", change: 10, reason: "Чётко" },
                                { character: "senior_dev", change: 10, reason: "Ответственность" }
                            ],
                            correct: true 
                        },
                        { 
                            text: "💬 Написать тимлиду в личку: 'Максим, я случайно сломал сборку. Как лучше починить?'", 
                            nextScene: "task_comm_9_result_neutral",
                            effects: [
                                { character: "timlid", change: 10, reason: "Честность" },
                                { character: "hr", change: 5, reason: "Дискретность" },
                                { character: "sysadmin", change: 5, reason: "Конкретно" },
                                { character: "senior_dev", change: 10, reason: "Уважение" }
                            ],
                            correct: false 
                        },
                        { 
                            text: "🔧 Попытаться починить молча", 
                            nextScene: "task_comm_9_result_neutral2",
                            effects: [
                                { character: "timlid", change: 0, reason: "Рискованно" },
                                { character: "hr", change: -5, reason: "Скрытность" },
                                { character: "sysadmin", change: 0, reason: "Нейтрально" },
                                { character: "senior_dev", change: 0, reason: "Нейтрально" }
                            ],
                            correct: false 
                        },
                    ],
                },
            ],
        },
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 9 ===
{
    id: "task_comm_9_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Превосходно! Честность и проактивность — лучший способ решить проблему. Максим особенно оценил открытость.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task_comm_10" }],
        },
    ],
},
{
    id: "task_comm_9_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Скрывать ошибку — худшее решение. Честность всегда ценится выше, чем попытка уйти от ответственности.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "task_comm_10" }],
        },
    ],
},
{
    id: "task_comm_9_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Хорошо, что сообщил руководителю, но лучше написать в общий чат — так команда быстрее среагирует.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "task_comm_10" }],
        },
    ],
},
{
    id: "task_comm_9_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Молчаливое исправление — рискованно. Лучше сразу сообщить о проблеме.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "task_comm_10" }],
        },
    ],
},
       // ==================== ЗАДАНИЕ 10: Еженедельный отчёт ====================
{
    id: "task_comm_10",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Ситуация: нужно написать отчёт о проделанной работе.",
            emotion: "normal",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Как напишешь?",
            emotion: "thinking",
            choices: [
                { 
                    text: "📝 'Сделал то, сделал это, всё ок'", 
                    nextScene: "task_comm_10_result_neutral",
                    effects: [
                        { character: "timlid", change: 5, reason: "Кратко" },
                        { character: "hr", change: 5, reason: "Нормально" },
                        { character: "sysadmin", change: 10, reason: "Кратко" },
                        { character: "senior_dev", change: 5, reason: "Неинформативно" }
                    ],
                    correct: false 
                },
                { 
                    text: "📊 'На этой неделе завершил задачу X, начал Y, возникла проблема Z, решил так'", 
                    nextScene: "task_comm_10_result_good",
                    effects: [
                        { character: "timlid", change: 15, reason: "Структурно и по делу" },
                        { character: "hr", change: 10, reason: "Понятно и вежливо" },
                        { character: "sysadmin", change: 15, reason: "Чётко и кратко" },
                        { character: "senior_dev", change: 15, reason: "Аргументированно" }
                    ],
                    correct: true 
                },
                { 
                    text: "📄 Написать простыню из 10 пунктов", 
                    nextScene: "task_comm_10_result_bad",
                    effects: [
                        { character: "timlid", change: -5, reason: "Многословно" },
                        { character: "hr", change: -5, reason: "Перегруз информацией" },
                        { character: "sysadmin", change: -10, reason: "Много воды" },
                        { character: "senior_dev", change: -5, reason: "Неструктурно" }
                    ],
                    correct: false 
                },
                { 
                    text: "👍 'Всё хорошо, работаю'", 
                    nextScene: "task_comm_10_result_neutral2",
                    effects: [
                        { character: "timlid", change: 0, reason: "Ничего не сказал" },
                        { character: "hr", change: 0, reason: "Ничего не сказал" },
                        { character: "sysadmin", change: 5, reason: "Кратко" },
                        { character: "senior_dev", change: 0, reason: "Неинформативно" }
                    ],
                    correct: false 
                },
            ],
        },
    ],
},
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 10 ===
{
    id: "task_comm_10_result_good",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Идеальный отчёт! Структурированно, по делу, с указанием проблем и решений. Лёша оценил краткость, Катя — глубину.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "comm_final" }],
        },
    ],
},
{
    id: "task_comm_10_result_bad",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Слишком много деталей — никто не будет это читать. Нужно уметь выделять главное.",
            emotion: "compassion",
            choices: [{ text: "Дальше", nextScene: "comm_final" }],
        },
    ],
},
{
    id: "task_comm_10_result_neutral",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Кратко, но слишком общо. Добавь конкретики по задачам.",
            emotion: "normal",
            choices: [{ text: "Дальше", nextScene: "comm_final" }],
        },
    ],
},
{
    id: "task_comm_10_result_neutral2",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Слишком общий отчёт. Лёша оценил краткость, но остальным не хватило информации.",
            emotion: "thinking",
            choices: [{ text: "Дальше", nextScene: "comm_final" }],
        },
    ],
},
            // ==================== ФИНАЛ БЛОКА 2 ====================
           {
            id: "comm_final",
            background: "office",
            characters: ["nova"],
            dialogs: [
                {
                    speaker: "Nova",
                    text: "Поздравляю! Ты прошёл блок 'Стиль общения'!",
                    emotion: "laugh",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Ты узнал, как общаться с разными людьми в рабочих ситуациях. Это важный навык!",
                    emotion: "smile",
                    choices: null,
                },
                {
                    speaker: "Nova",
                    text: "Готов продолжить?",
                    emotion: "smile",
                    choices: [
                        {
                            text: "💾 Сохранить и продолжить",
                            nextScene: "continue_to_next",
                            emotion: "smile",
                        },
                        {
                            text: "🔄 Пройти заново",
                            nextScene: "comm_intro",
                            emotion: "thinking",
                        },
                    ],
                },
            ],
        },

        {
            id: "continue_to_next",
            background: "office",
            characters: [],
            dialogs: [],
            onLoad: () => {
                this.saveProgress();
                setTimeout(() => {
                    window.location.href = "between-blocks2.html";
                }, 500);
            },
        },
    ];
}

    getFinalRelationPhrase(characterId) {
        const value = this.relations[characterId].value;

        if (value >= 70) {
            const phrases = {
                timlid: `"С вами приятно работать! Надёжный коллега, не подводите."`,
                hr: `"Вы замечательный! Всегда всё делаете правильно."`,
                sysadmin: `"Уважаю! С вами легко работать, всё схватываете на лету."`,
                senior_dev: `"Горжусь вами! Растёте прямо на глазах."`,
            };
            return phrases[characterId] || `"Молодец, так держать!"`;
        } else if (value >= 40) {
            const phrases = {
                timlid: `"Хорошо работаете, но есть куда расти. Я в вас верю."`,
                hr: `"Молодец, но старайтесь больше. У вас получится!"`,
                sysadmin: `"Неплохо, но могло быть лучше. Читайте документацию."`,
                senior_dev: `"Неплохо, но давайте глубже разбираться. Потенциал есть!"`,
            };
            return phrases[characterId] || `"Неплохо, работайте дальше!"`;
        } else if (value >= 10) {
            const phrases = {
                timlid: `"Нормально, но я ожидал большего. Подтянитесь."`,
                hr: `"Ну такое... Могло быть и лучше. Старайтесь!"`,
                sysadmin: `"Средне. Бывает лучше, бывает хуже."`,
                senior_dev: `"Так себе. Но не отчаивайтесь, всё впереди!"`,
            };
            return phrases[characterId] || `"Нормально, работайте дальше."`;
        } else if (value >= -10) {
            const phrases = {
                timlid: `"Нейтрально пока. Посмотрим, как дальше пойдёт."`,
                hr: `"Ни рыба ни мясо. Я в вас верю, исправляйтесь!"`,
                sysadmin: `"Нейтрально. Никаких эмоций."`,
                senior_dev: `"Пока никак. Но я не теряю надежды!"`,
            };
            return phrases[characterId] || `"Пока никак, посмотрим."`;
        } else if (value >= -30) {
            const phrases = {
                timlid: `"Напряжённо... Исправляйте ошибки."`,
                hr: `"Обидно, знаете ли. Я же в вас верила!"`,
                sysadmin: `"Напряг. Не люблю, когда ко мне не по адресу приходят."`,
                senior_dev: `"Грустно. Разочаровали, если честно."`,
            };
            return phrases[characterId] || `"Напряжённые отношения, исправляйтесь."`;
        } else {
            const phrases = {
                timlid: `"Серьёзно? Вот так? Мне грустно."`,
                hr: `"Плачу в подушку... Вы меня расстроили..."`,
                sysadmin: `"Печально. Совсем не уважаете."`,
                senior_dev: `"Разочарована. Думала, вы лучше."`,
            };
            return phrases[characterId] || `"Конфликт. Срочно меняйте подход!"`;
        }
    }

    getFinalResults() {
        let text = "📊 Ваши отношения с командой:\n\n";

        Object.keys(this.relations).forEach((charId) => {
            const rel = this.relations[charId];
            let status = "";
            let advice = "";

            if (rel.value >= 70) {
                status = "⭐ Лучший друг";
                advice = "Так держать!";
            } else if (rel.value >= 40) {
                status = "👍 Хорошие отношения";
                advice = "Можно и улучшить";
            } else if (rel.value >= 10) {
                status = "👌 Нормально";
                advice = "Старайтесь больше";
            } else if (rel.value >= -10) {
                status = "😐 Нейтрально";
                advice = "Есть куда расти";
            } else if (rel.value >= -30) {
                status = "😕 Напряжённо";
                advice = "Исправляйте ошибки";
            } else {
                status = "👎 Конфликт";
                advice = "Срочно меняйте подход!";
            }

            text += `${rel.name}: ${rel.value > 0 ? "+" : ""}${rel.value} — ${status}\n   💡 ${advice}\n\n`;
        });

        const total = Object.values(this.relations).reduce(
            (sum, r) => sum + r.value,
            0,
        );
        let verdict = "";
        if (total >= 200) verdict = "🎉 Вы супер-звезда! Команда вас обожает!";
        else if (total >= 100)
            verdict = "🌟 Отличный старт! С вами приятно работать.";
        else if (total >= 0) verdict = "👍 Неплохо, но есть над чем работать.";
        else
            verdict = "😥 Сложный старт. Постарайтесь наладить контакт с командой.";

        text += `\n${verdict}`;

        return text;
    }

    getFinalEmotion(characterId) {
        const value = this.relations[characterId].value;

        if (value >= 70) {
            if (characterId === "timlid") return "smile";
            if (characterId === "hr") return "happy";
            if (characterId === "sysadmin") return "smile";
            if (characterId === "senior_dev") return "smile";
        } else if (value >= 40) {
            if (characterId === "timlid") return "approving";
            if (characterId === "hr") return "happy";
            if (characterId === "sysadmin") return "smile";
            if (characterId === "senior_dev") return "smile";
        } else if (value >= 10) {
            return "normal";
        } else if (value >= -10) {
            if (characterId === "timlid") return "normal";
            if (characterId === "hr") return "concerned";
            if (characterId === "sysadmin") return "tired";
            if (characterId === "senior_dev") return "thinking";
        } else if (value >= -30) {
            if (characterId === "timlid") return "angry";
            if (characterId === "hr") return "upset";
            if (characterId === "sysadmin") return "annoyed";
            if (characterId === "senior_dev") return "disappointed";
        } else {
            if (characterId === "timlid") return "angry";
            if (characterId === "hr") return "upset";
            if (characterId === "sysadmin") return "annoyed";
            if (characterId === "senior_dev") return "disappointed";
        }

        return "normal";
    }
    // === ЗАГРУЗКА СЦЕН ===

    loadSceneById(sceneId) {
        if (this.loadingScene) return;
        this.loadingScene = true;

        console.log(`🔄 Загрузка сцены: "${sceneId}"`);
        if (sceneId === "continue_to_next") {
            // Сохраняем перед переходом
            this.saveProgress();

            // Анимация перехода
            document.body.style.transition = "opacity 0.5s ease";
            document.body.style.opacity = "0";

            setTimeout(() => {
                window.location.href = "between-blocks2.html"; // или сразу novel-block2.html
            }, 500);
            return;
        }

        if (sceneId === "back_to_menu") {
            setTimeout(() => {
                window.location.href = "menu.html";
            }, 500);
            return;
        }

        const scene = this.story.find((s) => s.id === sceneId);
        if (!scene) {
            console.error(`❌ Сцена ${sceneId} не найдена`);
            this.loadingScene = false;
            return;
        }

        if (scene.onLoad) {
            scene.onLoad();
        }

        this.currentSceneId = sceneId;
        this.currentSceneIndex = this.story.indexOf(scene);
        this.currentDialogIndex = 0;

        // Плавное затемнение текста
        this.elements.dialogText.style.transition = "opacity 0.2s ease";
        this.elements.dialogText.style.opacity = "0";

        setTimeout(() => {
            this.elements.dialogText.innerHTML = "";
            this.elements.dialogText.style.minHeight = "";

            this.updateBackground(scene.background);

            // Если сцена в режиме singleCharacter — не показываем никого сразу
            if (scene.singleCharacterMode) {
                this.hideAllCharacters();
            } else {
                this.updateCharacters(scene.characters);
            }

            // Плавное появление текста
            setTimeout(() => {
                this.elements.dialogText.style.opacity = "1";
                this.showCurrentDialog();
                this.loadingScene = false;
            }, 300);
        }, 200);
    }

    showCurrentDialog() {
        if (this.dialogTimeout) {
            clearTimeout(this.dialogTimeout);
            this.dialogTimeout = null;
        }

        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];

        if (!dialog) return;

        this.stopCurrentAnimation();
        this.elements.speakerName.textContent = dialog.speaker;

        // Цвета для имён
        const colors = {
            Nova: "#00d2ff",
            Максим: "#ff9f43",
            София: "#ff6b6b",
            Лёша: "#54a0ff",
            Катя: "#00d2b5",
            Рассказчик: "#ffd700",
            Знакомство: "#ffd700",
            Итоги: "#00d2ff",
        };

        if (this.elements.speakerName) {
            this.elements.speakerName.style.color =
                colors[dialog.speaker] || "#ffffff";
        }

        // Показываем персонажа с нужной эмоцией (без лишней задержки)
        if (dialog.showCharacter !== undefined) {
            if (dialog.showCharacter) {
                this.showSingleCharacter(dialog.showCharacter, dialog.emotion);
            } else {
                this.hideAllCharacters();
            }
        }

        // Меняем эмоцию для уже существующего персонажа (без лишней задержки)
        if (dialog.emotion) {
            const speakerId = this.getCharacterIdByName(dialog.speaker);
            if (speakerId) {
                this.changeCharacterEmotion(speakerId, dialog.emotion);
            }
        }

        this.addToHistory(dialog.speaker, dialog.text);

        let text = dialog.text;
        if (typeof text === "function") {
            text = text.call(this);
        }

        if (dialog.choices && dialog.choices.length > 0) {
            this.showTextInstantly(text);

            if (this.skipMode) {
                setTimeout(() => {
                    this.autoSelectChoice(dialog.choices[0]);
                }, 300);
                return;
            }

            this.dialogTimeout = setTimeout(() => {
                this.showChoices(dialog.choices);
                this.elements.choicesContainer.classList.add("active");
                this.dialogTimeout = null;
            }, 300);
        } else {
            this.typeText(text);
        }
    }
    getCharacterIdByName(name) {
        const map = {
            Максим: "timlid",
            София: "hr",
            Лёша: "sysadmin",
            Катя: "senior_dev",
            Nova: "nova",
        };
        return map[name] || null;
    }

    autoSelectChoice(choice) {
        console.log(`🤖 Автовыбор: ${choice.text.substring(0, 30)}...`);
        this.handleChoice(choice);
    }

    showChoices(choices) {
        this.elements.choicesContainer.innerHTML = "";
        this.elements.choicesContainer.classList.add("active");

        choices.forEach((choice, index) => {
            const button = document.createElement("button");
            button.className = "choice-btn";

            if (index < 9) {
                const keyBadge = document.createElement("span");
                keyBadge.className = "key-badge";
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

            button.appendChild(document.createTextNode(choice.text));

            button.addEventListener("click", (e) => {
                e.stopPropagation();
                button.style.transform = "scale(0.95)";
                button.style.backgroundColor = "rgba(0, 210, 255, 0.3)";

                setTimeout(() => {
                    this.handleChoice(choice);
                }, 200);
            });

            this.elements.choicesContainer.appendChild(button);
        });

        // Плавное появление кнопок
        const choiceButtons =
            this.elements.choicesContainer.querySelectorAll(".choice-btn");
        choiceButtons.forEach((btn, i) => {
            btn.style.opacity = "0";
            btn.style.transform = "translateY(20px)";

            setTimeout(() => {
                btn.style.transition = "opacity 0.3s ease, transform 0.3s ease";
                btn.style.opacity = "1";
                btn.style.transform = "translateY(0)";
            }, i * 80); // ускорил появление кнопок
        });
    }

handleChoice(choice) {
    console.log("✅ Выбран вариант:", choice.text.substring(0, 30) + "...");

    this.elements.choicesContainer.classList.remove("active");
    this.elements.choicesContainer.innerHTML = "";
    this.elements.dialogText.innerHTML = "";

    // ===== ПРОВЕРКА: если это кнопка "Пройти заново" =====
    if (choice.text.includes("Пройти заново") || choice.text.includes("🔄")) {
        // Полный сброс
        this.fullReset();
        return;
    }

    // Обновляем отношения (для остальных выборов)
    if (choice.character && choice.change !== undefined) {
        this.updateRelation(choice.character, choice.change, choice.reason);

        if (choice.correct) {
            this.stats.correct++;
        }
        this.stats.total++;
    }

    this.saveProgress();

    if (choice.emotion && choice.character) {
        setTimeout(() => {
            this.changeCharacterEmotion(choice.character, choice.emotion);
        }, 200);
    }

    setTimeout(() => {
        if (choice.nextScene) {
            this.saveProgress();
            this.loadSceneById(choice.nextScene);
        }
    }, 500);
}
    // === МЕТОДЫ ДЛЯ ТЕКСТА ===

    typeText(text) {
        if (this.isTyping) return;

        this.isTyping = true;
        this.elements.dialogText.innerHTML = "";
        this.elements.typingIndicator.style.display = "block";

        if (this.skipMode) {
            this.showTextInstantly(text);
            return;
        }

        this.elements.dialogText.classList.add("text-appear");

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
        this.elements.dialogText.classList.add("typing-complete");
        this.elements.typingIndicator.style.display = "none";

        setTimeout(() => {
            this.elements.dialogText.classList.remove(
                "text-appear",
                "typing-complete",
            );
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
        this.elements.dialogText.innerHTML = text;
        this.elements.typingIndicator.style.display = "none";
        this.stopCurrentAnimation();
    }

    nextDialog() {
      if (this.isTransitioning || this.waitingForChoice) {
        return;
    }
    if (this.isTransitioning) return;

    if (this.skipMode) {
        this.continueToNextDialog();
        return;
    }

    if (this.isTyping) {
        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];

        let text = dialog.text;
        if (typeof text === "function") {
            text = text.call(this);
        }

        this.showTextInstantly(text);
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
    if (this.currentDialogIndex >= scene.dialogs.length) {
    this.currentDialogIndex = scene.dialogs.length - 1;
    this.isTransitioning = false;
    return;
}

    clearTimeout(this.dialogTimeout);
  if (!this.skipMode) {
        this.saveProgress();
    }
    const delay = this.skipMode ? 50 : 250;

    this.dialogTimeout = setTimeout(() => {
    this.showCurrentDialog();
    this.isTransitioning = false;
    this.dialogTimeout = null;
}, delay);
}
    restartGame() {
        // Сброс отношений
        Object.keys(this.relations).forEach((key) => {
            this.relations[key].value = 0;
        });

        // Сброс статистики
        this.stats = { correct: 0, total: 0, hints: 0 };

        // Сброс истории
        this.dialogHistory = [];

        // Обновляем панель
        this.updateRelationsDisplay();

        // Загружаем первую сцену
        this.loadSceneById("intro");

        // Закрываем меню
        this.togglePauseMenu();
    }
    // === ФОН И ПЕРСОНАЖИ ===

    updateBackground(bgName) {
        const bgElement = this.elements.background;
        const imageUrl = this.images.backgrounds[bgName];

        bgElement.style.opacity = "0";

        setTimeout(() => {
            if (imageUrl) {
                bgElement.style.backgroundImage = `url('${imageUrl}')`;
                bgElement.style.backgroundSize = "cover";
                bgElement.style.backgroundPosition = "center";
                bgElement.style.backgroundRepeat = "no-repeat";
            } else {
                const gradients = {
                    office: "linear-gradient(180deg, #2c3e50 0%, #3498db 100%)",
                    lobby: "linear-gradient(180deg, #1e1e2f 0%, #2a2a40 100%)",
                    morning: "linear-gradient(180deg, #0a1a2d 0%, #1a3a5f 100%)",
                };
                bgElement.style.background = gradients[bgName] || gradients.office;
                bgElement.style.backgroundImage = "none";
            }

            bgElement.style.transition = "opacity 0.8s ease";
            bgElement.style.opacity = "1";
        }, 300);
    }

    updateCharacters(characterIds) {
        const container = this.elements.charactersContainer;
        container.innerHTML = "";

        if (!characterIds || characterIds.length === 0) {
            return;
        }

        characterIds.forEach((charId, index) => {
            // Для каждого персонажа нужно определить его эмоцию из первого диалога
            // Пока используем default
            const characterDiv = this.createCharacterElement(charId);
            container.appendChild(characterDiv);

            setTimeout(
                () => {
                    characterDiv.style.opacity = "0";
                    characterDiv.style.transform = "translateY(50px)";
                    characterDiv.style.transition =
                        "opacity 0.5s ease, transform 0.5s ease";

                    requestAnimationFrame(() => {
                        characterDiv.style.opacity = "1";
                        characterDiv.style.transform = "translateY(0)";
                    });
                },
                300 + index * 150,
            );
        });
    }

    // Создаёт элемент персонажа
    createCharacterElement(charId, emotion = null) {
        const characterDiv = document.createElement("div");
        characterDiv.className = `character ${charId}`;
        characterDiv.id = `character-${charId}`;

        const img = document.createElement("img");
        img.className = "character-sprite";
        img.alt = charId;

        // Если эмоция указана — используем её, иначе default
        const targetEmotion = emotion || this.getDefaultEmotion(charId);
        if (
            this.images.characters[charId] &&
            this.images.characters[charId][targetEmotion]
        ) {
            img.src = this.images.characters[charId][targetEmotion];
            img.dataset.currentEmotion = targetEmotion;
        }

        characterDiv.appendChild(img);
        return characterDiv;
    }

    // Показывает только одного персонажа (для сцены знакомства)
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

    // Скрывает всех персонажей
    hideAllCharacters() {
        const container = this.elements.charactersContainer;
        const characters = container.querySelectorAll(".character");
        characters.forEach((char) => {
            char.style.transition = "opacity 0.3s ease";
            char.style.opacity = "0";
            setTimeout(() => char.remove(), 300);
        });
    }

 hideAllCharacters() {
    this.elements.charactersContainer.innerHTML = "";
}

    addSingleCharacter(charId, index) {
        const container = this.elements.charactersContainer;

        const characterDiv = document.createElement("div");
        characterDiv.className = `character ${charId}`;
        characterDiv.id = `character-${charId}`;
        characterDiv.style.opacity = "0";
        characterDiv.style.transform = "translateY(50px)";

        const img = document.createElement("img");
        img.className = "character-sprite";
        img.alt = charId;

        const defaultEmotion = this.getDefaultEmotion(charId);
        if (
            this.images.characters[charId] &&
            this.images.characters[charId][defaultEmotion]
        ) {
            img.src = this.images.characters[charId][defaultEmotion];
        } else {
            img.style.width = "220px";
            img.style.height = "280px";
            img.style.backgroundColor = this.relations[charId]?.color || "#667eea";
            img.style.borderRadius = "20px";
            img.style.display = "flex";
            img.style.alignItems = "center";
            img.style.justifyContent = "center";
            img.style.color = "white";
            img.style.fontSize = "3rem";

            const emojis = {
                nova: "👩‍💼",
                timlid: "👨‍💼",
                hr: "👩‍💼",
                sysadmin: "👨‍🔧",
                senior_dev: "👩‍💻",
            };
            img.textContent = emojis[charId] || "👤";
        }

        characterDiv.appendChild(img);
        container.appendChild(characterDiv);

        // Анимация появления
        setTimeout(() => {
            characterDiv.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            characterDiv.style.opacity = "1";
            characterDiv.style.transform = "translateY(0)";
        }, 100);
    }

    getDefaultEmotion(characterId) {
        const emotions = {
            nova: "normal",
            timlid: "normal",
            hr: "normal",
            sysadmin: "normal",
            senior_dev: "normal",
        };
        return emotions[characterId] || "normal";
    }

    // === ЖУРНАЛ ДИАЛОГОВ ===

    addToHistory(speaker, text) {
        const entry = {
            speaker: speaker,
            text: text,
            timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
            }),
        };

        this.dialogHistory.push(entry);

        if (
            this.elements.dialogLog &&
            !this.elements.dialogLog.classList.contains("hidden")
        ) {
            this.updateLogDisplay();
        }
    }

    updateLogDisplay() {
        if (!this.elements.logContent) return;

        this.elements.logContent.innerHTML = "";

        if (this.dialogHistory.length === 0) {
            const emptyMessage = document.createElement("div");
            emptyMessage.className = "log-empty";
            emptyMessage.innerHTML = "📝 История диалогов пуста";
            emptyMessage.style.cssText = `
                text-align: center;
                color: rgba(255,255,255,0.5);
                padding: 50px 20px;
                font-style: italic;
            `;
            this.elements.logContent.appendChild(emptyMessage);
            return;
        }

        this.dialogHistory.forEach((entry, index) => {
            const logEntry = document.createElement("div");
            logEntry.className = "log-entry";
            logEntry.style.cssText = `
                margin-bottom: 15px;
                padding: 12px;
                background: rgba(255,255,255,0.05);
                border-radius: 8px;
                border-left: 3px solid ${entry.speaker === "Nova" ? "#00d2ff" : "#ffd700"};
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
                        color: ${entry.speaker === "Nova" ? "#00d2ff" : "#ffd700"};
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

        setTimeout(() => {
            this.elements.logContent.scrollTop =
                this.elements.logContent.scrollHeight;
        }, 100);
    }

    toggleDialogLog() {
        if (!this.elements.dialogLog) return;

        const isHidden = this.elements.dialogLog.classList.contains("hidden");

        if (isHidden) {
            this.elements.dialogLog.classList.remove("hidden");
            this.updateLogDisplay();
            document.body.style.overflow = "hidden";
            console.log("📖 Журнал открыт");
        } else {
            this.elements.dialogLog.classList.add("hidden");
            document.body.style.overflow = "";
            console.log("📖 Журнал закрыт");
        }
    }

    // === ОБРАБОТЧИКИ СОБЫТИЙ ===
    setupEventListeners() {
        // Клик для продолжения
        document.addEventListener("click", (e) => {
            const hasActiveChoices =
                this.elements.choicesContainer.classList.contains("active") &&
                this.elements.choicesContainer.children.length > 0;

            if (hasActiveChoices) {
                if (e.target.closest(".choice-btn")) {
                    return;
                }
                if (e.target.closest("#choices")) {
                    return;
                }
                this.showChoiceHint();
                return;
            }

            if (
                e.target.closest(".dialog-controls") ||
                e.target.closest(".menu-btn") ||
                e.target.closest("#skip-confirm")
            ) {
                return;
            }

            if (
                !this.elements.pauseMenu.classList.contains("hidden") ||
                !this.elements.dialogLog.classList.contains("hidden")
            ) {
                return;
            }
if (this.isTransitioning || this.waitingForChoice) {
    return;
}
            this.showClickAnimation(e.clientX, e.clientY);
            this.nextDialog();
        });

        // Меню - кнопка ≡
        this.elements.menuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.togglePauseMenu();
        });

        // Продолжить игру из меню
        this.elements.continueBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.togglePauseMenu();
        });

        // В главное меню
        this.elements.mainmenuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            window.location.href = "menu.html";
        });

        // Начать заново
        this.elements.restartBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (confirm("Начать блок заново? Все отношения сбросятся.")) {
                // Сброс отношений
                Object.keys(this.relations).forEach((key) => {
                    this.relations[key].value = 0;
                });
                this.stats = { correct: 0, total: 0, hints: 0 };
                this.updateRelationsDisplay();
                this.currentSceneId = null;
                this.currentSceneIndex = 0;
                this.currentDialogIndex = 0;
                this.dialogHistory = [];
                this.elements.logContent.innerHTML = "";
                this.loadSceneById("intro");
                this.togglePauseMenu();
            }
        });

        // Журнал
        if (this.elements.logBtn) {
            this.elements.logBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggleDialogLog();
            });
        }

        // Кнопка закрытия журнала
        if (this.elements.closeLog) {
            this.elements.closeLog.addEventListener("click", (e) => {
                e.stopPropagation();
                this.toggleDialogLog();
            });
        }

        // Закрытие по клику вне журнала
        document.addEventListener("click", (e) => {
            if (
                this.elements.dialogLog &&
                !this.elements.dialogLog.classList.contains("hidden")
            ) {
                if (!e.target.closest("#dialog-log") && !e.target.closest("#log-btn")) {
                    this.toggleDialogLog();
                }
            }
        });

        // // Авторежим
        // this.elements.autoBtn.addEventListener("click", () => {
        //     this.autoMode = !this.autoMode;
        //     this.elements.autoBtn.classList.toggle("active", this.autoMode);

        //     if (this.autoMode && !this.isTyping) {
        //         setTimeout(() => this.nextDialog(), 1500);
        //     }
        // });

        // // Пропуск
        // this.elements.skipBtn.addEventListener("click", (e) => {
        //     e.stopPropagation();

        //     if (this.skipConfirmShown) return;

        //     if (this.skipMode) {
        //         this.disableSkipMode();
        //         return;
        //     }

        //     this.showSkipConfirm();
        // });

        // Клавиатура
        document.addEventListener("keydown", (e) => this.handleKeyPress(e));
        window.addEventListener("beforeunload", () => {
        this.saveProgress();
    });
    }


    handleKeyPress(e) {
        // Проверяем, есть ли активные выборы
        const hasActiveChoices =
            this.elements.choicesContainer.classList.contains("active") &&
            this.elements.choicesContainer.children.length > 0;

        // Если есть активные выборы
        if (hasActiveChoices) {
            const continueKeys = ["Enter", " ", "Space", "ArrowRight", "PageDown"];

            // Если нажата клавиша продолжения - просто игнорируем (НЕ показываем подсказку)
            if (continueKeys.includes(e.key) || e.key === " ") {
                e.preventDefault();
                // В первом файле здесь showChoiceHint(), но мы его убрали
                console.log("Клик игнорируется - нужно сделать выбор");
                return;
            }

            // Выбор по цифрам 1-9
            if (e.key >= "1" && e.key <= "9") {
                e.preventDefault();
                const choiceIndex = parseInt(e.key) - 1;
                this.selectChoiceByIndex(choiceIndex);
                return;
            }

            // Для клавиш Escape и других - оставляем обычное поведение
        }

        // Если открыто меню или журнал - не обрабатываем
        if (
            !this.elements.pauseMenu.classList.contains("hidden") ||
            !this.elements.dialogLog.classList.contains("hidden")
        ) {
            return;
        }

        // Обычная обработка клавиш (если нет активных выборов)
        switch (e.key) {
            case "Enter":
            case " ":
            case "Space":
            case "ArrowRight":
            case "PageDown":
                e.preventDefault();
                // Дополнительная проверка - если вдруг выборы появились между проверками
                if (hasActiveChoices) return;
                this.showClickAnimation(window.innerWidth / 2, window.innerHeight / 2);
                this.nextDialog();
                break;

            case "Escape":
                e.preventDefault();
                // Если открыто окно подтверждения пропуска
                if (this.skipConfirmShown) {
                    this.hideSkipConfirm();
                } else if (!this.elements.pauseMenu.classList.contains("hidden")) {
                    this.elements.pauseMenu.classList.add("hidden");
                } else {
                    this.togglePauseMenu();
                }
                break;

            case "a":
            case "A":
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.elements.autoBtn.click();
                }
                break;

            case "s":
            case "S":
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.elements.skipBtn.click();
                }
                break;

            case "l":
            case "L":
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.toggleDialogLog();
                }
                break;

            case "F1":
                e.preventDefault();
                this.showControlsHelp();
                break;
        }
    }
    // Добавьте метод для экспорта истории (опционально)
    exportHistory() {
        const historyText = this.dialogHistory
            .map((entry) => `[${entry.timestamp}] ${entry.speaker}: ${entry.text}`)
            .join("\n\n");

        const blob = new Blob([historyText], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `dialog-history-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();

        console.log("💾 История экспортирована");
    }

    // Кнопка экспорта (можно добавить в интерфейс)
    addExportButton() {
        const statsDiv = document.createElement("div");
        statsDiv.className = "log-stats";

        const count = this.dialogHistory.length;
        statsDiv.innerHTML = `
        <div>Всего записей: <span>${count}</span></div>
        <button class="clear-history-btn" id="clear-history">Очистить</button>
        <button class="clear-history-btn" id="export-history">💾 Экспорт</button>
    `;

        this.elements.dialogLog.appendChild(statsDiv);

        // Обработчики
        document.getElementById("clear-history")?.addEventListener("click", () => {
            if (confirm("Очистить историю диалогов?")) {
                this.clearHistory();
            }
        });

        document.getElementById("export-history")?.addEventListener("click", () => {
            this.exportHistory();
        });
    }
    // ==================== АНИМАЦИИ И ВИЗУАЛЬНЫЕ ЭФФЕКТЫ ====================
    selectChoiceByIndex(index) {
        const choiceButtons =
            this.elements.choicesContainer.querySelectorAll(".choice-btn");

        if (index >= 0 && index < choiceButtons.length) {
            console.log(`🔢 Выбор варианта ${index + 1} по клавише`);

            // Визуальный эффект
            const button = choiceButtons[index];
            button.style.transform = "scale(0.95)";
            button.style.backgroundColor = "rgba(0, 210, 255, 0.3)";
            button.style.transition = "all 0.2s ease";

            // Добавляем эффект фокуса
            button.style.outline = "3px solid #00d2ff";
            button.style.outlineOffset = "2px";

            // Программно вызываем клик
            setTimeout(() => {
                button.click();
            }, 150);

            // Убираем эффект фокуса после клика
            setTimeout(() => {
                button.style.outline = "none";
            }, 500);
        } else {
            // Если неверный индекс, показываем подсказку
            this.showChoiceHint(
                `Используйте клавиши 1-${choiceButtons.length} для выбора`,
            );
        }
    }
    // ==================== НОВЫЙ МЕТОД: ПОДСКАЗКА ВЫБОРА ====================

    showChoiceHint(customMessage = null) {
        // Удаляем старую подсказку, если есть
        const oldHint = document.querySelector(".choice-hint");
        if (oldHint) oldHint.remove();

        // Определяем сообщение
        const message = customMessage || "⚠️ Сначала сделайте выбор";

        // Создаем новую подсказку
        const hint = document.createElement("div");
        hint.className = "choice-hint";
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
        if (!document.querySelector("#hint-animation-style")) {
            const style = document.createElement("style");
            style.id = "hint-animation-style";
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
                @keyframes fadeOut {
    0% { opacity: 1; }
    70% { opacity: 1; }
    100% { opacity: 0; display: none; }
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
        const choiceButtons =
            this.elements.choicesContainer.querySelectorAll(".choice-btn");

        if (choiceButtons.length > 0) {
            // Создаем подсказку в углу экрана
            const keyHint = document.createElement("div");
            keyHint.className = "keyboard-hint";

            let hintText = "⌨️ Клавиши: ";
            for (let i = 0; i < Math.min(choiceButtons.length, 9); i++) {
                hintText += `${i + 1} `;
            }
            hintText += "- для выбора";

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
            const animStyle = document.createElement("style");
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
                    keyHint.style.opacity = "0";
                    keyHint.style.transition = "opacity 0.5s ease";
                    setTimeout(() => keyHint.remove(), 500);
                }
            }, 5000);
        }
    }

    showClickAnimation(x, y) {
        const indicator = document.createElement("div");
        indicator.className = "click-indicator";
        indicator.style.left = `${x - 30}px`;
        indicator.style.top = `${y - 30}px`;

        document.body.appendChild(indicator);

        setTimeout(() => {
            indicator.classList.add("active");

            setTimeout(() => {
                indicator.remove();
            }, 500);
        }, 10);
    }

    showClickHint() {
        const oldHint = document.querySelector(".clickable-hint");
        if (oldHint) oldHint.remove();

        const hint = document.createElement("div");
        hint.className = "clickable-hint";
        hint.textContent = "Кликните или нажмите Пробел для продолжения";
        hint.style.opacity = "0";

        this.elements.dialogText.parentElement.appendChild(hint);

        setTimeout(() => {
            hint.style.transition = "opacity 0.5s ease";
            hint.style.opacity = "0.7";
        }, 100);
    }

    showInitialAnimations() {
        const dialogWindow = document.querySelector(".dialog-window");
        dialogWindow.style.transform = "translateY(100%)";

        setTimeout(() => {
            dialogWindow.style.transition =
                "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            dialogWindow.style.transform = "translateY(0)";
        }, 500);

        const timeDisplay = document.querySelector(".time-display");
        timeDisplay.style.opacity = "0";

        setTimeout(() => {
            timeDisplay.style.transition = "opacity 1s ease";
            timeDisplay.style.opacity = "1";
        }, 1000);
    }

    addAnimationsStyles() {
        const style = document.createElement("style");
        style.textContent = `
        .text-appear {
            animation: text-appear 0.3s ease-out;
        }
        
        .typing-complete {
            animation: typing-complete 0.2s ease-out;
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
        
        /* Плавное появление/исчезновение контейнера с диалогом */
        .dialog-window {
            transition: transform 0.3s ease;
        }
        
        /* Плавное появление текста */
        .text-content {
            transition: opacity 0.2s ease;
        }
        
        @keyframes text-appear {
            0% {
                opacity: 0;
                transform: translateY(5px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes typing-complete {
            0% { 
                filter: brightness(1.1);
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
    selectChoiceByIndex(index) {
        const choiceButtons =
            this.elements.choicesContainer.querySelectorAll(".choice-btn");

        if (index >= 0 && index < choiceButtons.length) {
            console.log(`🔢 Выбор варианта ${index + 1} по клавише`);

            const button = choiceButtons[index];

            // Визуальный эффект
            button.style.transform = "scale(0.95)";
            button.style.backgroundColor = "rgba(0, 210, 255, 0.3)";
            button.style.transition = "all 0.2s ease";
            button.style.outline = "3px solid #00d2ff";
            button.style.outlineOffset = "2px";

            // Вызываем клик
            setTimeout(() => {
                button.click();
            }, 150);

            // Убираем эффект фокуса
            setTimeout(() => {
                button.style.outline = "none";
            }, 500);
        }
    }

    showChoiceHint(customMessage = null) {
        const oldHint = document.querySelector(".choice-hint");
        if (oldHint) oldHint.remove();

        const message = customMessage || "⚠️ Сначала сделайте выбор";

        const hint = document.createElement("div");
        hint.className = "choice-hint";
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

        if (!document.querySelector("#hint-animation-style")) {
            const style = document.createElement("style");
            style.id = "hint-animation-style";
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

        setTimeout(() => {
            if (hint.parentNode) {
                hint.remove();
            }
        }, 2000);
    }

    showKeyHints() {
        const choiceButtons =
            this.elements.choicesContainer.querySelectorAll(".choice-btn");

        if (choiceButtons.length > 0) {
            const keyHint = document.createElement("div");
            keyHint.className = "keyboard-hint";

            let hintText = "⌨️ Клавиши: ";
            for (let i = 0; i < Math.min(choiceButtons.length, 9); i++) {
                hintText += `${i + 1} `;
            }
            hintText += "- для выбора";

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
                    keyHint.style.opacity = "0";
                    keyHint.style.transition = "opacity 0.5s ease";
                    setTimeout(() => keyHint.remove(), 500);
                }
            }, 5000);
        }
    }

    showClickAnimation(x, y) {
        const indicator = document.createElement("div");
        indicator.className = "click-indicator";
        indicator.style.left = `${x - 30}px`;
        indicator.style.top = `${y - 30}px`;

        document.body.appendChild(indicator);

        setTimeout(() => {
            indicator.classList.add("active");

            setTimeout(() => {
                indicator.remove();
            }, 500);
        }, 10);
    }

    showClickHint() {
        const oldHint = document.querySelector(".clickable-hint");
        if (oldHint) oldHint.remove();

        const hint = document.createElement("div");
        hint.className = "clickable-hint";
        hint.textContent = "Кликните или нажмите Пробел для продолжения";
        hint.style.opacity = "0";

        this.elements.dialogText.parentElement.appendChild(hint);

        setTimeout(() => {
            hint.style.transition = "opacity 0.5s ease";
            hint.style.opacity = "0.7";
        }, 100);
    }

    // === МЕНЮ ===

    togglePauseMenu() {
        const isHidden = this.elements.pauseMenu.classList.contains("hidden");

        if (isHidden) {
            this.elements.pauseMenu.classList.remove("hidden");
            this.elements.pauseMenu.style.display = "flex";
            this.elements.pauseMenu.style.opacity = "0";

            setTimeout(() => {
                this.elements.pauseMenu.style.transition = "opacity 0.3s ease";
                this.elements.pauseMenu.style.opacity = "1";
            }, 10);

            const wasAutoMode = this.autoMode;
            if (wasAutoMode) {
                this.autoMode = false;
                this.elements.autoBtn.classList.remove("active");
            }
        } else {
            this.elements.pauseMenu.style.opacity = "0";

            setTimeout(() => {
                this.elements.pauseMenu.classList.add("hidden");
                this.elements.pauseMenu.style.display = "none";
            }, 300);
        }
    }

    // === SKIP ФУНКЦИОНАЛ ===

    setupSkipFunctionality() {
        const skipBtn = this.elements.skipBtn;

        skipBtn.replaceWith(skipBtn.cloneNode(true));
        this.elements.skipBtn = document.getElementById("skip-btn");

        this.elements.skipBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            e.preventDefault();

            console.log("🖱️ Клик по кнопке SKIP");

            if (this.skipMode) {
                this.disableSkipMode();
                return;
            }

            this.showSkipConfirm();
        });

        this.elements.skipBtn.addEventListener("mousedown", (e) => {
            e.preventDefault();
            this.elements.skipBtn.style.transform = "scale(0.95)";
        });

        this.elements.skipBtn.addEventListener("mouseup", () => {
            this.elements.skipBtn.style.transform = "scale(1)";
        });

        this.elements.skipBtn.addEventListener("mouseleave", () => {
            this.elements.skipBtn.style.transform = "scale(1)";
        });

        if (this.elements.skipYes) {
            this.elements.skipYes.addEventListener("click", (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.confirmSkip();
            });
        }

        if (this.elements.skipNo) {
            this.elements.skipNo.addEventListener("click", (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.hideSkipConfirm();
            });
        }

        if (this.elements.skipConfirm) {
            this.elements.skipConfirm.addEventListener("click", (e) => {
                if (e.target === this.elements.skipConfirm) {
                    this.hideSkipConfirm();
                }
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && this.skipConfirmShown) {
                e.preventDefault();
                this.hideSkipConfirm();
            }
        });
    }

    showSkipConfirm() {
        console.log("📦 Показываем окно подтверждения");

        this.skipConfirmShown = true;

        this.elements.skipConfirm.classList.remove("hidden");

        setTimeout(() => {
            this.elements.skipConfirm.classList.add("active");
        }, 10);

        document.body.style.overflow = "hidden";
        this.elements.skipConfirm.style.pointerEvents = "auto";

        if (this.autoMode) {
            this.autoMode = false;
            this.elements.autoBtn.classList.remove("active");
        }

        if (this.typingInterval) {
            clearInterval(this.typingInterval);
            this.typingInterval = null;
        }
    }

    hideSkipConfirm() {
        console.log("📦 Скрываем окно подтверждения");

        this.skipConfirmShown = false;

        this.elements.skipConfirm.classList.remove("active");
        document.body.style.overflow = "";

        setTimeout(() => {
            this.elements.skipConfirm.classList.add("hidden");
        }, 300);
    }

    confirmSkip() {
        console.log("✅ Пропуск подтвержден");

        this.hideSkipConfirm();
        this.enableSkipMode();
        this.skipToFinal();
    }

    enableSkipMode() {
        console.log("⏩ Включаем режим пропуска");

        this.skipMode = true;
        this.elements.skipBtn.classList.add("active");

        this.stopCurrentAnimation();

        const scene = this.story[this.currentSceneIndex];
        if (scene && scene.dialogs && scene.dialogs[this.currentDialogIndex]) {
            const dialog = scene.dialogs[this.currentDialogIndex];
            let text = dialog.text;
            if (typeof text === "function") {
                text = text.call(this);
            }
            this.showTextInstantly(text);
        }
    }

    disableSkipMode() {
        console.log("⏸️ Выключаем режим пропуска");

        this.skipMode = false;
        this.elements.skipBtn.classList.remove("active");

        if (this.elements.skipProgress) {
            this.elements.skipProgress.style.width = "0%";
        }
    }

    skipToFinal() {
        console.log("🚀 Быстрый переход к финалу...");

        const container = document.querySelector(".novel-container");
        if (container) {
            container.style.transition = "opacity 0.5s ease";
            container.style.opacity = "0";
        }

        setTimeout(() => {
            this.loadSceneById("final_results");
            container.style.opacity = "1";
        }, 500);
    }

    // === ПРЕДЗАГРУЗКА ===

    preloadImages() {
        console.log("🖼️ Предзагрузка изображений...");

        const imageUrls = [];

        Object.values(this.images.backgrounds).forEach((url) => {
            imageUrls.push(url);
        });

        Object.values(this.images.characters).forEach((character) => {
            Object.values(character).forEach((url) => {
                imageUrls.push(url);
            });
        });

        imageUrls.forEach((url) => {
            const img = new Image();
            img.src = url;
            img.onerror = () => {
                console.warn(`❌ Не удалось загрузить изображение: ${url}`);
            };
        });
    }

    showInitialAnimations() {
        const dialogWindow = document.querySelector(".dialog-window");
        if (dialogWindow) {
            dialogWindow.style.transform = "translateY(100%)";

            setTimeout(() => {
                dialogWindow.style.transition =
                    "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
                dialogWindow.style.transform = "translateY(0)";
            }, 500);
        }

        const timeDisplay = document.querySelector(".time-display");
        if (timeDisplay) {
            timeDisplay.style.opacity = "0";

            setTimeout(() => {
                timeDisplay.style.transition = "opacity 1s ease";
                timeDisplay.style.opacity = "1";
            }, 1000);
        }
    }

    // === СТИЛИ ===

    addStyles() {
        const style = document.createElement("style");
        style.textContent = `
            /* Стили для панели отношений */
            .relations-panel {
                position: absolute;
                top: 80px;
                right: 20px;
                width: 250px;
                background: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(10px);
                border: 2px solid rgba(0, 210, 255, 0.3);
                border-radius: 15px;
                padding: 15px;
                color: white;
                z-index: 10;
                font-family: 'Ubuntu', sans-serif;
                box-shadow: 0 5px 20px rgba(0,0,0,0.5);
                animation: slideIn 0.5s ease;
            }
            
            .relations-title {
                text-align: center;
                color: #ffd700;
                margin-bottom: 15px;
                font-size: 1.1rem;
                border-bottom: 1px solid rgba(255,255,255,0.2);
                padding-bottom: 8px;
            }
            
            .relation-item {
                margin-bottom: 12px;
                position: relative;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            
            .relation-name {
                width: 70px;
                font-size: 0.9rem;
                color: #ccc;
            }
            
            .relation-bar {
                flex: 1;
                height: 8px;
                background: rgba(255,255,255,0.1);
                border-radius: 4px;
                overflow: hidden;
            }
            
            .relation-fill {
                height: 100%;
                width: 0%;
                transition: width 0.3s ease;
                border-radius: 4px;
            }
            
            .relation-value {
                width: 40px;
                font-size: 0.8rem;
                font-weight: bold;
                text-align: right;
            }
            
            @keyframes slideIn {
                from { right: -300px; opacity: 0; }
                to { right: 20px; opacity: 1; }
            }
            
            @keyframes slideLeft {
                from { right: -30px; opacity: 0; }
                to { right: -40px; opacity: 1; }
            }
            
            @keyframes bubbleAppear {
                from { opacity: 0; transform: scale(0.8); }
                to { opacity: 1; transform: scale(1); }
            }
            
            @keyframes bubbleFade {
                to { opacity: 0; transform: translateY(-10px); }
            }
            
            .key-badge {
                display: inline-block;
                width: 22px;
                height: 22px;
                background: rgba(0, 210, 255, 0.3);
                border: 1px solid #00d2ff;
                border-radius: 4px;
                text-align: center;
                line-height: 22px;
                font-size: 12px;
                margin-right: 8px;
                color: #00d2ff;
            }
            
            @media (max-width: 768px) {
                .relations-panel {
                    display: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    addAnimationsStyles() {
        const style = document.createElement("style");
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
        document.head.appendChild(style);
    }

    addChoiceStyles() {
        const style = document.createElement("style");
        style.id = "choice-styles";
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

    addLogStyles() {
        const style = document.createElement("style");
        style.id = "log-styles";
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
}
