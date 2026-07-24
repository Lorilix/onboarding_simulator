// ==================== БЛОК 4: KPI + СИМУЛЯТОР ДНЯ + РАЗВИЛКА ====================

class KPISimulatorBlock {
    constructor() {
        // === СИСТЕМА ОТНОШЕНИЙ ===
        this.relations = {
            timlid: { name: "Максим", value: 0, color: "#ff9f43" },
            hr: { name: "София", value: 0, color: "#ff6b6b" },
            sysadmin: { name: "Лёша", value: 0, color: "#54a0ff" },
            senior_dev: { name: "Катя", value: 0, color: "#00d2b5" },
        };

        // === СИСТЕМА KPI ===
        this.kpi = {
            speed: 50,
            quality: 50,
            communication: 50,
            initiative: 50
        };

        // Состояние игры
        this.currentSceneId = null;
        this.currentSceneIndex = 0;
        this.currentDialogIndex = 0;
        this.isTyping = false;
        this.dialogSpeed = 30;
        this.dialogHistory = [];
        this.typingInterval = null;
        this.loadingScene = false;
        this.chosenPath = null;
        this.chosenMentor = null;
        this.isTransitioning = false;
this.dialogTimeout = null;
this.choiceTimeout = null;
this.autoChoiceTimeout = null;
this.waitingForChoice = false;

        // Данные симулятора
        this.simulatorTime = 540; // 9:00 в минутах
        this.simulatorTasksDone = 0;
        this.simulatorMaxTasks = 5;

        // Изображения
        this.images = {
            backgrounds: {
                office: "assets/backgrounds/office_night.webp",
                lobby: "assets/backgrounds/lobby.webp",
                morning: "assets/backgrounds/morning.webp",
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

        // DOM элементы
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
            relationsPanel: document.getElementById("relations-panel"),
        };

        
        this.story = this.createStory();
        this.init();
    }

  init() {
    console.log('📊 Блок 4: "KPI и приоритеты" инициализирован');
    this.addStyles();
    this.addKPIPanelStyles();
    this.addAnimationsStyles();
    this.addChoiceStyles();
    this.addLogStyles();
    this.preloadImages();
    this.setupEventListeners();
    
    // ✅ ЗДЕСЬ ЗАГРУЖАЕМ СОХРАНЕНИЕ (после создания this.story)
    const hasSave = this.loadProgress();
    
    if (hasSave && this.currentSceneId) {
        console.log(`🔄 Загружаем сохранённую сцену: ${this.currentSceneId}`);
        this.loadSceneById(this.currentSceneId);
    } else {
        console.log("🔄 Начинаем с intro");
        this.loadSceneById("intro");
    }
    
    this.updateKPIDisplay();
    this.updateRelationsDisplay();
    this.showInitialAnimations();
}
// ==================== МОБИЛЬНАЯ ПАНЕЛЬ KPI ====================
setupMobileKPI() {
    const toggleBtn = document.getElementById('kpi-toggle');
    if (!toggleBtn) {
        console.warn('⚠️ Кнопка KPI не найдена');
        return;
    }
    
    const mobilePanel = document.createElement('div');
    mobilePanel.className = 'kpi-panel-mobile';
    mobilePanel.id = 'kpi-panel-mobile';
    
    const overlay = document.createElement('div');
    overlay.className = 'relations-overlay'; // Используем тот же оверлей
    overlay.id = 'kpi-overlay';
    
    document.body.appendChild(overlay);
    document.body.appendChild(mobilePanel);

    // Копируем содержимое из основной панели KPI
    const updateMobilePanel = () => {
        const originalPanel = document.querySelector('.kpi-panel');
        if (!originalPanel) {
            console.warn('⚠️ KPI панель не найдена');
            // Если панели нет, создаём из данных
            this.buildMobileKPIPanel(mobilePanel);
            return;
        }
        
        mobilePanel.innerHTML = '';
        
        const title = document.createElement('div');
        title.className = 'kpi-title';
        title.textContent = '📊 KPI показатели';
        mobilePanel.appendChild(title);
        
        const items = originalPanel.querySelectorAll('.kpi-item');
        if (items.length === 0) {
            this.buildMobileKPIPanel(mobilePanel);
            return;
        }
        
        items.forEach(item => {
            mobilePanel.appendChild(item.cloneNode(true));
        });
    };

    // Открыть/закрыть
    const togglePanel = () => {
        const isOpen = mobilePanel.classList.contains('active');
        if (isOpen) {
            mobilePanel.classList.remove('active');
            overlay.classList.remove('active');
            toggleBtn.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            updateMobilePanel();
            mobilePanel.classList.add('active');
            overlay.classList.add('active');
            toggleBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePanel();
    });

    overlay.addEventListener('click', () => {
        if (mobilePanel.classList.contains('active')) {
            togglePanel();
        }
    });

    // Обновляем панель при изменении KPI
    const originalUpdate = this.updateKPIDisplay;
    this.updateKPIDisplay = function() {
        originalUpdate.call(this);
        if (mobilePanel.classList.contains('active')) {
            updateMobilePanel();
        }
    };

    // Сохраняем ссылки
    this.kpiMobilePanel = mobilePanel;
    this.updateKpiMobilePanel = updateMobilePanel;
}

// Создаём KPI панель из данных (если нет DOM-элемента)
buildMobileKPIPanel(container) {
    container.innerHTML = '';
    
    const title = document.createElement('div');
    title.className = 'kpi-title';
    title.textContent = '📊 KPI показатели';
    container.appendChild(title);
    
    const kpiData = [
        { key: 'speed', name: '⚡ Скорость' },
        { key: 'quality', name: '🏆 Качество' },
        { key: 'communication', name: '💬 Коммуникация' },
        { key: 'initiative', name: '💡 Инициатива' }
    ];
    
    kpiData.forEach(({ key, name }) => {
        const item = document.createElement('div');
        item.className = 'kpi-item';
        
        const nameEl = document.createElement('span');
        nameEl.className = 'kpi-name';
        nameEl.textContent = name;
        
        const bar = document.createElement('div');
        bar.className = 'kpi-bar';
        
        const fill = document.createElement('div');
        fill.className = 'kpi-fill';
        fill.id = `mobile-kpi-${key}`;
        fill.style.width = `${this.kpi[key] || 50}%`;
        
        const value = document.createElement('span');
        value.className = 'kpi-value';
        value.id = `mobile-kpi-${key}-val`;
        value.textContent = this.kpi[key] || 50;
        
        bar.appendChild(fill);
        item.appendChild(nameEl);
        item.appendChild(bar);
        item.appendChild(value);
        container.appendChild(item);
    });
}
// ==================== МОБИЛЬНАЯ ШКАЛА ОТНОШЕНИЙ ====================
setupMobileRelations() {
    const toggleBtn = document.getElementById('relations-toggle');
    const mobilePanel = document.createElement('div');
    mobilePanel.className = 'relations-panel-mobile';
    mobilePanel.id = 'relations-panel-mobile';
    
    const overlay = document.createElement('div');
    overlay.className = 'relations-overlay';
    overlay.id = 'relations-overlay';
    
    document.body.appendChild(overlay);
    document.body.appendChild(mobilePanel);

    // Копируем содержимое из основной панели
    const updateMobilePanel = () => {
        const originalPanel = this.elements.relationsPanel;
        if (!originalPanel) return;
        
        mobilePanel.innerHTML = '';
        
        const title = document.createElement('div');
        title.className = 'relations-title';
        title.textContent = '❤️ Отношения с командой';
        mobilePanel.appendChild(title);
        
        const items = originalPanel.querySelectorAll('.relation-item');
        items.forEach(item => {
            mobilePanel.appendChild(item.cloneNode(true));
        });
    };

    // Открыть/закрыть
    const togglePanel = () => {
        const isOpen = mobilePanel.classList.contains('active');
        if (isOpen) {
            mobilePanel.classList.remove('active');
            overlay.classList.remove('active');
            toggleBtn.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            updateMobilePanel();
            mobilePanel.classList.add('active');
            overlay.classList.add('active');
            toggleBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePanel();
    });

    overlay.addEventListener('click', () => {
        if (mobilePanel.classList.contains('active')) {
            togglePanel();
        }
    });

    // Обновляем панель при изменении отношений
    const originalUpdate = this.updateRelationsDisplay;
    this.updateRelationsDisplay = function() {
        originalUpdate.call(this);
        if (mobilePanel.classList.contains('active')) {
            updateMobilePanel();
        }
    };

    // Сохраняем ссылку для обновления
    this.mobilePanel = mobilePanel;
    this.updateMobilePanel = updateMobilePanel;
}
    // ==================== ЗАГРУЗКА И СОХРАНЕНИЕ ====================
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

        // ✅ ДОБАВЬ: Восстанавливаем KPI
        if (saveData.kpi) {
            this.kpi = saveData.kpi;
            console.log("📀 Восстановлены KPI:", this.kpi);
        }

        // ✅ ДОБАВЬ: Восстанавливаем выбранный путь
        if (saveData.careerPath) {
            this.chosenPath = saveData.careerPath.path || null;
            this.chosenMentor = saveData.careerPath.mentor || null;
            console.log(`📀 Восстановлен путь: ${this.chosenPath}, наставник: ${this.chosenMentor}`);
        }

        // Восстанавливаем историю диалогов
        if (saveData.dialogHistory) {
            this.dialogHistory = saveData.dialogHistory;
            console.log(`📀 Восстановлена история: ${this.dialogHistory.length} записей`);
        }

        // Восстанавливаем позицию в сюжете
        if (saveData.lastSceneId) {
            this.currentSceneId = saveData.lastSceneId;
            this.currentDialogIndex = saveData.lastDialogIndex || 0;
            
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
        kpi: this.kpi,  // ✅ уже есть
        careerPath: this.chosenPath ? { path: this.chosenPath, mentor: this.chosenMentor } : null,  // ✅ уже есть
        dialogHistory: this.dialogHistory,
        lastBlock: "kpi_simulator",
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
            position: fixed; bottom: 20px; right: 20px;
            background: rgba(0,0,0,0.7); color: #00ff88;
            padding: 5px 10px; border-radius: 20px;
            font-size: 12px; z-index: 9999;
            animation: fadeOut 1.5s ease forwards;
        `;
        document.body.appendChild(indicator);
        setTimeout(() => indicator.remove(), 1500);
    }

    // ==================== KPI СИСТЕМА ====================

    updateKPI(category, change) {
        if (this.kpi[category] !== undefined) {
            let newValue = this.kpi[category] + change;
            newValue = Math.max(0, Math.min(100, newValue));
            this.kpi[category] = newValue;
            this.updateKPIDisplay();
            console.log(`📊 KPI ${category}: ${newValue} (${change > 0 ? "+" : ""}${change})`);
        }
    }

    updateKPIDisplay() {
        const speedFill = document.getElementById("kpi-speed");
        const speedVal = document.getElementById("kpi-speed-val");
        const qualityFill = document.getElementById("kpi-quality");
        const qualityVal = document.getElementById("kpi-quality-val");
        const commFill = document.getElementById("kpi-comm");
        const commVal = document.getElementById("kpi-comm-val");
        const initFill = document.getElementById("kpi-init");
        const initVal = document.getElementById("kpi-init-val");

        if (speedFill) { speedFill.style.width = `${this.kpi.speed}%`; speedVal.textContent = this.kpi.speed; }
        if (qualityFill) { qualityFill.style.width = `${this.kpi.quality}%`; qualityVal.textContent = this.kpi.quality; }
        if (commFill) { commFill.style.width = `${this.kpi.communication}%`; commVal.textContent = this.kpi.communication; }
        if (initFill) { initFill.style.width = `${this.kpi.initiative}%`; initVal.textContent = this.kpi.initiative; }
    }

    // ==================== СИСТЕМА ОТНОШЕНИЙ ====================

    updateRelation(characterId, change, reason = "") {
        if (!this.relations[characterId]) return;
        const oldValue = this.relations[characterId].value;
        let newValue = oldValue + change;
        newValue = Math.max(-50, Math.min(100, newValue));
        this.relations[characterId].value = newValue;
        console.log(`❤️ ${this.relations[characterId].name}: ${oldValue} → ${newValue}`);
        this.updateRelationsDisplay();
        this.showRelationChange(characterId, change);
        if (change > 0) this.changeCharacterEmotion(characterId, "smile");
        else if (change < 0) this.changeCharacterEmotion(characterId, this.getNegativeEmotion(characterId));
        this.saveProgress();
    }

    getNegativeEmotion(characterId) {
        const emotions = { timlid: "angry", hr: "upset", sysadmin: "annoyed", senior_dev: "disappointed" };
        return emotions[characterId] || "normal";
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

    showRelationChange(characterId, change) {
        const panel = this.elements.relationsPanel;
        if (!panel) return;
        const item = panel.querySelector(`.relation-item[data-character="${characterId}"]`);
        if (!item) return;
        const badge = document.createElement("span");
        badge.className = "relation-change";
        badge.textContent = change > 0 ? `+${change}` : change;
        badge.style.cssText = `
            position: absolute; right: -30px; top: 50%; transform: translateY(-50%);
            color: ${change > 0 ? "#00ff88" : "#ff6b6b"}; font-weight: bold;
            animation: slideLeft 0.5s ease forwards;
        `;
        item.style.position = "relative";
        item.appendChild(badge);
        setTimeout(() => badge.remove(), 500);
    }

    changeCharacterEmotion(characterId, emotion) {
        const character = document.getElementById(`character-${characterId}`);
        if (!character) return;
        const img = character.querySelector("img");
        if (!img || img.dataset.currentEmotion === emotion) return;
        const newSrc = this.images.characters[characterId]?.[emotion];
        if (!newSrc) return;
        img.style.transition = "opacity 0.2s ease";
        img.style.opacity = "0";
        setTimeout(() => {
            img.src = newSrc;
            img.dataset.currentEmotion = emotion;
            setTimeout(() => { img.style.opacity = "1"; }, 50);
        }, 150);
    }

    // ==================== СЮЖЕТ ====================

    createStory() {
        return [
            // === ВСТУПЛЕНИЕ ===
            {
                id: "intro",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "📊 Добро пожаловать в блок KPI и приоритетов!", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "KPI — это ключевые показатели эффективности. Они показывают, насколько хорошо ты работаешь.", emotion: "normal", choices: null },
                    { speaker: "Nova", text: "Сегодня мы устроим симуляцию рабочего дня. Твои решения будут влиять на KPI и отношения с командой.", emotion: "thinking", choices: null },
                    { speaker: "Nova", text: "Готова? Поехали! 🚀", emotion: "laugh", choices: [{ text: "Начать симуляцию!", nextScene: "simulator_task_1" }] },
                ],
            },

            // === ЗАДАЧА 1: Критический баг ===
            {
                id: "simulator_task_1",
                background: "office",
                characters: ["sysadmin", "nova"],
                dialogs: [
                    { speaker: "Лёша", text: "Сервер упал! Клиенты не могут зайти в систему. Это критический баг!", emotion: "annoyed", choices: null },
                    { speaker: "Nova", text: "Что делаем?", emotion: "thinking", choices: [
                        { text: "🔥 Срочно чинить баг", nextScene: "simulator_task_1_fix", kpiEffect: { speed: +10, quality: +15, communication: 0, initiative: +5 }, relationEffect: { sysadmin: +15, timlid: +5 } },
                        { text: "📄 Сначала сделать отчёт для Максима", nextScene: "simulator_task_1_report", kpiEffect: { speed: +5, quality: -10, communication: -5, initiative: -10 }, relationEffect: { sysadmin: -15, timlid: +5 } },
                        { text: "☕ Пойти попить кофе, подумать", nextScene: "simulator_task_1_coffee", kpiEffect: { speed: -15, quality: -10, communication: -5, initiative: -10 }, relationEffect: { sysadmin: -20, hr: -5 } }
                    ] }
                ],
            },
            {
                id: "simulator_task_1_fix",
                background: "office",
                characters: ["sysadmin", "nova"],
                dialogs: [
                    { speaker: "Лёша", text: "Спасибо! Вдвоём мы быстро всё починили. Ты настоящий профессионал!", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Отличная работа! Баг исправлен, клиенты довольны.", emotion: "smile", choices: [{ text: "Дальше", nextScene: "simulator_task_2" }] },
                ],
            },
            {
                id: "simulator_task_1_report",
                background: "office",
                characters: ["timlid", "nova"],
                dialogs: [
                    { speaker: "Максим", text: "Спасибо за отчёт, но Лёша очень зол. В следующий раз сначала чини баги.", emotion: "angry", choices: null },
                    { speaker: "Nova", text: "Отчёт готов, но команда не в восторге.", emotion: "compassion", choices: [{ text: "Дальше", nextScene: "simulator_task_2" }] },
                ],
            },
            {
                id: "simulator_task_1_coffee",
                background: "office",
                characters: ["sysadmin", "nova"],
                dialogs: [
                    { speaker: "Лёша", text: "Ты серьёзно? Пока ты кофе пил, прод падал! Я всё сам сделал.", emotion: "angry", choices: null },
                    { speaker: "Nova", text: "Лёша очень зол. Так делать не стоит.", emotion: "upset", choices: [{ text: "Дальше", nextScene: "simulator_task_2" }] },
                ],
            },

            // === ЗАДАЧА 2: Отчёт для Максима ===
            {
                id: "simulator_task_2",
                background: "office",
                characters: ["timlid", "nova"],
                dialogs: [
                    { speaker: "Максим", text: "Мне нужен отчёт по проекту. Сделаешь до обеда?", emotion: "normal", choices: null },
                    { speaker: "Nova", text: "Твои действия?", emotion: "thinking", choices: [
                        { text: "📊 Сделать отчёт качественно", nextScene: "simulator_task_2_good", kpiEffect: { speed: +5, quality: +15, communication: +5, initiative: +5 }, relationEffect: { timlid: +15, hr: +5 } },
                        { text: "⚡ Сделать быстро, но кое-как", nextScene: "simulator_task_2_fast", kpiEffect: { speed: +15, quality: -10, communication: -5, initiative: -5 }, relationEffect: { timlid: -10 } },
                        { text: "🙏 Попросить помощи у Кати", nextScene: "simulator_task_2_help", kpiEffect: { speed: +5, quality: +10, communication: +15, initiative: -5 }, relationEffect: { senior_dev: +10, timlid: +5 } }
                    ] }
                ],
            },
            {
                id: "simulator_task_2_good",
                background: "office",
                characters: ["timlid", "nova"],
                dialogs: [
                    { speaker: "Максим", text: "Отличный отчёт! Всё чётко, по делу. Так держать!", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Максим доволен. Качество важнее скорости в этом деле.", emotion: "smile", choices: [{ text: "Дальше", nextScene: "simulator_task_3" }] },
                ],
            },
            {
                id: "simulator_task_2_fast",
                background: "office",
                characters: ["timlid", "nova"],
                dialogs: [
                    { speaker: "Максим", text: "Отчёт есть, но в нём ошибки. Придётся переделывать.", emotion: "angry", choices: null },
                    { speaker: "Nova", text: "Быстро — не значит хорошо. Качество страдает.", emotion: "thinking", choices: [{ text: "Дальше", nextScene: "simulator_task_3" }] },
                ],
            },
            {
                id: "simulator_task_2_help",
                background: "office",
                characters: ["senior_dev", "nova"],
                dialogs: [
                    { speaker: "Катя", text: "Конечно, помогу. Вместе быстрее и лучше!", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Катя ценит, что ты обратился за помощью. Команда — это сила!", emotion: "smile", choices: [{ text: "Дальше", nextScene: "simulator_task_3" }] },
                ],
            },

            // === ЗАДАЧА 3: Помощь Кате ===
            {
                id: "simulator_task_3",
                background: "office",
                characters: ["senior_dev", "nova"],
                dialogs: [
                    { speaker: "Катя", text: "У меня сложный баг в коде. Не поможешь разобраться?", emotion: "normal", choices: null },
                    { speaker: "Nova", text: "Что выберешь?", emotion: "thinking", choices: [
                        { text: "💻 Помочь Кате", nextScene: "simulator_task_3_help", kpiEffect: { speed: -5, quality: +10, communication: +15, initiative: +10 }, relationEffect: { senior_dev: +15, hr: +5 } },
                        { text: "📝 Заняться своими задачами", nextScene: "simulator_task_3_alone", kpiEffect: { speed: +10, quality: +5, communication: -10, initiative: -5 }, relationEffect: { senior_dev: -10 } },
                        { text: "👥 Позвать всю команду", nextScene: "simulator_task_3_team", kpiEffect: { speed: -5, quality: +15, communication: +10, initiative: +10 }, relationEffect: { senior_dev: +10, sysadmin: +5, hr: +5 } }
                    ] }
                ],
            },
            {
                id: "simulator_task_3_help",
                background: "office",
                characters: ["senior_dev", "nova"],
                dialogs: [
                    { speaker: "Катя", text: "Спасибо! Вдвоём мы быстро нашли решение. Ты классная!", emotion: "excited", choices: null },
                    { speaker: "Nova", text: "Катя очень ценит помощь. Отношения укрепились!", emotion: "smile", choices: [{ text: "Дальше", nextScene: "simulator_task_4" }] },
                ],
            },
            {
                id: "simulator_task_3_alone",
                background: "office",
                characters: ["senior_dev", "nova"],
                dialogs: [
                    { speaker: "Катя", text: "Понятно... Я сама разберусь.", emotion: "disappointed", choices: null },
                    { speaker: "Nova", text: "Катя немного расстроена. В команде важна взаимопомощь.", emotion: "compassion", choices: [{ text: "Дальше", nextScene: "simulator_task_4" }] },
                ],
            },
            {
                id: "simulator_task_3_team",
                background: "office",
                characters: ["senior_dev", "nova"],
                dialogs: [
                    { speaker: "Катя", text: "Ого, ты созвал всех! Вместе мы горы свернём!", emotion: "excited", choices: null },
                    { speaker: "Nova", text: "Отличный подход! Команда сплотилась вокруг проблемы.", emotion: "smile", choices: [{ text: "Дальше", nextScene: "simulator_task_4" }] },
                ],
            },

            // === ЗАДАЧА 4: Чай с Софией ===
            {
                id: "simulator_task_4",
                background: "office",
                characters: ["hr", "nova"],
                dialogs: [
                    { speaker: "София", text: "Пойдём на кофе? Давно не общались.", emotion: "happy", choices: null },
                    { speaker: "Nova", text: "Твой выбор?", emotion: "thinking", choices: [
                        { text: "☕ Пойти на кофе", nextScene: "simulator_task_4_yes", kpiEffect: { speed: 0, quality: 0, communication: +15, initiative: +5 }, relationEffect: { hr: +15, timlid: -5 } },
                        { text: "📚 Остаться работать", nextScene: "simulator_task_4_no", kpiEffect: { speed: +10, quality: +5, communication: -5, initiative: -5 }, relationEffect: { hr: -10 } }
                    ] }
                ],
            },
            {
                id: "simulator_task_4_yes",
                background: "office",
                characters: ["hr", "nova"],
                dialogs: [
                    { speaker: "София", text: "Как приятно поболтать! Ты душка!", emotion: "happy", choices: null },
                    { speaker: "Nova", text: "София в восторге. Коммуникация — это важно!", emotion: "smile", choices: [{ text: "Дальше", nextScene: "simulator_task_5" }] },
                ],
            },
            {
                id: "simulator_task_4_no",
                background: "office",
                characters: ["hr", "nova"],
                dialogs: [
                    { speaker: "София", text: "Жаль... В другой раз тогда.", emotion: "upset", choices: null },
                    { speaker: "Nova", text: "София расстроена. Иногда стоит отвлекаться от работы.", emotion: "compassion", choices: [{ text: "Дальше", nextScene: "simulator_task_5" }] },
                ],
            },

            // === ЗАДАЧА 5: Изучение документации ===
            {
                id: "simulator_task_5",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "У тебя есть час на изучение новой документации. Это повысит твои навыки.", emotion: "thinking", choices: null },
                    { speaker: "Nova", text: "Что делаем?", emotion: "thinking", choices: [
                        { text: "📖 Усердно учиться", nextScene: "simulator_task_5_study", kpiEffect: { speed: 0, quality: +15, communication: 0, initiative: +15 }, relationEffect: { senior_dev: +10, timlid: +5 } },
                        { text: "💼 Делать рабочие задачи", nextScene: "simulator_task_5_work", kpiEffect: { speed: +15, quality: +5, communication: 0, initiative: -10 }, relationEffect: { timlid: +10, senior_dev: -5 } }
                    ] }
                ],
            },
            {
                id: "simulator_task_5_study",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "Отлично! Твои знания выросли. Это поможет в будущем.", emotion: "smile", choices: [{ text: "Подвести итоги дня", nextScene: "simulator_result" }] },
                ],
            },
            {
                id: "simulator_task_5_work",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "Задачи сделаны, но ты упустил возможность прокачаться.", emotion: "thinking", choices: [{ text: "Подвести итоги дня", nextScene: "simulator_result" }] },
                ],
            },

            // === ИТОГИ СИМУЛЯТОРА ===
            {
                id: "simulator_result",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "🎯 Рабочий день закончен! Давай посмотрим на твои результаты.", emotion: "smile", choices: null },
                    { speaker: "Nova", text: this.getKPIResult.bind(this), emotion: "normal", choices: [
                        { text: "📊 Перейти к выбору пути", nextScene: "career_choice" }
                    ] },
                ],
            },

            // === КАРЬЕРНАЯ РАЗВИЛКА (твоя структура, не трогаем) ===
            {
                id: "career_choice",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "🎯 Теперь, когда ты понимаешь KPI и приоритеты, пора выбрать направление развития.", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Кто станет твоим наставником?", emotion: "thinking", choices: [
                        { text: "💻 Путь технаря (с Катей)", nextScene: "path_tech", effect: { mentor: "Катя", relations: { senior_dev: +20, sysadmin: +10, timlid: 0, hr: -5 } } },
                        { text: "📋 Путь менеджера (с Максимом)", nextScene: "path_manager", effect: { mentor: "Максим", relations: { timlid: +25, hr: +10, senior_dev: -10, sysadmin: -5 } } },
                        { text: "🚀 Путь предпринимателя (с Софией)", nextScene: "path_entrepreneur", effect: { mentor: "София", relations: { hr: +25, timlid: +5, senior_dev: -10, sysadmin: 0 } } },
                        { text: "🔧 Путь архитектора (с Лёшей)", nextScene: "path_architect", effect: { mentor: "Лёша", relations: { sysadmin: +25, senior_dev: +10, timlid: +5, hr: 0 } } }
                    ] }
                ],
            },
            {
                id: "path_tech",
                background: "office",
                characters: ["senior_dev", "nova"],
                dialogs: [
                    { speaker: "Катя", text: "Рада, что ты выбрала технический путь. У меня для тебя есть пара книг и курсов.", emotion: "smile", choices: null },
                    { speaker: "Катя", text: "Начнём завтра в 9 утра. Опоздания не принимаю.", emotion: "normal", choices: [{ text: "Согласиться", nextScene: "path_tech_confirm" }] },
                ],
            },
            {
                id: "path_tech_confirm",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "Отличный выбор! Катя редко кого берёт под крыло.", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Она говорит, что в тебе есть 'та самая искра настоящего разработчика'.", emotion: "laugh", choices: [{ text: "💾 Сохранить и продолжить", nextScene: "final_results" }] },
                ],
            },
            {
                id: "path_manager",
                background: "office",
                characters: ["timlid", "nova"],
                dialogs: [
                    { speaker: "Максим", text: "Хороший выбор. Менеджмент — это не просто 'покомандовать'.", emotion: "normal", choices: null },
                    { speaker: "Максим", text: "Научу тебя всему, что знаю. Завтра в 8 утра, не опаздывай.", emotion: "smile", choices: [{ text: "Согласиться", nextScene: "path_manager_confirm" }] },
                ],
            },
            {
                id: "path_manager_confirm",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "Максим редко кого хвалит, но он сказал: 'Из тебя выйдет толк'.", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Это высшая похвала от него!", emotion: "laugh", choices: [{ text: "💾 Сохранить и продолжить", nextScene: "final_results" }] },
                ],
            },
            {
                id: "path_entrepreneur",
                background: "office",
                characters: ["hr", "nova"],
                dialogs: [
                    { speaker: "София", text: "Ой, как здорово! Предпринимательство — это так вдохновляюще!", emotion: "happy", choices: null },
                    { speaker: "София", text: "У меня есть отличные связи, вместе что-нибудь придумаем!", emotion: "smile", choices: [{ text: "Согласиться", nextScene: "path_entrepreneur_confirm" }] },
                ],
            },
            {
                id: "path_entrepreneur_confirm",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "София уже строит планы, как помочь тебе с документацией для стартапа.", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "У неё отличные связи!", emotion: "laugh", choices: [{ text: "💾 Сохранить и продолжить", nextScene: "final_results" }] },
                ],
            },
            {
                id: "path_architect",
                background: "office",
                characters: ["sysadmin", "nova"],
                dialogs: [
                    { speaker: "Лёша", text: "Хм. Неожиданно. Думал, побежишь к Кате или Максиму.", emotion: "normal", choices: null },
                    { speaker: "Лёша", text: "Ладно. Раз выбрал — не пожалеешь. Завтра в 8 утра. Я не люблю ждать.", emotion: "smile", choices: [{ text: "Согласиться", nextScene: "path_architect_confirm" }] },
                ],
            },
            {
                id: "path_architect_confirm",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    { speaker: "Nova", text: "Я видела, как Лёша к себе подпускает... Это редкость.", emotion: "smile", choices: null },
                    { speaker: "Nova", text: "Он реально в тебя поверил!", emotion: "laugh", choices: [{ text: "💾 Сохранить и продолжить", nextScene: "final_results" }] },
                ],
            },

            // === ФИНАЛ ===
       {
    id: "final_results",
    background: "office",
    characters: [],
    singleCharacterMode: true,
    dialogs: [
        { speaker: "Nova", text: "🎉 ПОЗДРАВЛЯЮ! Ты прошёл все 4 блока онбординга!", emotion: "laugh", showCharacter: "nova", choices: null },
        { speaker: "Nova", text: this.getFinalRelationsSummary.bind(this), emotion: "smile", showCharacter: "nova", choices: null },
        { speaker: "Nova", text: this.getFinalKPISummary.bind(this), emotion: "smile", showCharacter: "nova", choices: null },
        { speaker: "Nova", text: "Твой путь в NeoCode только начинается! Впереди — большие свершения.", emotion: "smile", showCharacter: "nova", choices: [
            { text: "✨ Перейти к финалу ✨", nextScene: "go_to_final" }
        ] },
    ],
},
{
    id: "go_to_final",
    background: "office",
    characters: [],
    dialogs: [],
    onLoad: () => {
        console.log("🔥🔥🔥 СЦЕНА GO_TO_FINAL ВЫЗВАНА! 🔥🔥🔥");
        // Сохраняем перед переходом
        this.saveProgress();
        
        // Плавный переход
        document.body.style.transition = "opacity 0.8s ease";
        document.body.style.opacity = "0";
        
        setTimeout(() => {
            console.log("🚀 ПЕРЕХОД НА novel-final.html");
            window.location.href = "novel-final.html";
        }, 500);
    }
},
        ];
    }

    getKPIResult() {
        const avg = (this.kpi.speed + this.kpi.quality + this.kpi.communication + this.kpi.initiative) / 4;
        let verdict = "";
        if (avg >= 80) verdict = "🔥 Ты справилась блестяще! Твои KPI на высоте!";
        else if (avg >= 60) verdict = "👍 Хорошая работа! Есть куда расти, но результат отличный.";
        else if (avg >= 40) verdict = "📚 Неплохо, но в следующий раз постарайся больше.";
        else verdict = "💪 Сложный день. Но ты можешь лучше!";

        return `📊 ИТОГИ ДНЯ:\n\n⚡ Скорость: ${this.kpi.speed}\n🏆 Качество: ${this.kpi.quality}\n💬 Коммуникация: ${this.kpi.communication}\n💡 Инициатива: ${this.kpi.initiative}\n\n${verdict}`;
    }

    getFinalRelationsSummary() {
        let text = "📊 ИТОГИ ОТНОШЕНИЙ С КОМАНДОЙ:\n\n";
        Object.keys(this.relations).forEach((charId) => {
            const rel = this.relations[charId];
            let status = rel.value >= 70 ? "⭐ Друг" : rel.value >= 40 ? "👍 Хорошие" : rel.value >= 10 ? "👌 Нормальные" : "😐 Напряжённые";
            text += `${rel.name}: ${rel.value} — ${status}\n`;
        });
        return text;
    }

    getFinalKPISummary() {
        const avg = (this.kpi.speed + this.kpi.quality + this.kpi.communication + this.kpi.initiative) / 4;
        return `📈 ТВОИ KPI:\nСредний показатель: ${Math.round(avg)}%\n${avg >= 70 ? "Ты отличный сотрудник! 🌟" : "У тебя есть потенциал! Продолжай расти! 💪"}`;
    }

    // ==================== ЗАГРУЗКА СЦЕН ====================

   loadSceneById(sceneId) {
    console.log(`🔄 loadSceneById вызвана для сцены: "${sceneId}"`);
    if (this.loadingScene) return;
    this.loadingScene = true;
    console.log(`🔄 Загрузка сцены: "${sceneId}"`);

    if (sceneId === "back_to_menu") {
        setTimeout(() => { window.location.href = "menu.html"; }, 500);
        return;
    }

    const scene = this.story.find((s) => s.id === sceneId);
    if (!scene) {
        console.error(`❌ Сцена ${sceneId} не найдена`);
        this.loadingScene = false;
        return;
    }

    // ========== ДОБАВИТЬ ЭТОТ БЛОК ==========
    if (scene.onLoad) {
        console.log(`📌 Вызываем onLoad для сцены "${scene.id}"`);
        scene.onLoad();
    }
    // =======================================

    this.currentSceneId = sceneId;
    this.currentSceneIndex = this.story.indexOf(scene);
    this.currentDialogIndex = 0;

    this.elements.dialogText.style.transition = "opacity 0.2s ease";
    this.elements.dialogText.style.opacity = "0";

    setTimeout(() => {
        this.elements.dialogText.innerHTML = "";
        this.updateBackground(scene.background);
        if (scene.singleCharacterMode) {
            this.hideAllCharacters();
        } else {
            this.updateCharacters(scene.characters || []);
        }
        setTimeout(() => {
            this.elements.dialogText.style.opacity = "1";
            this.showCurrentDialog();
            this.loadingScene = false;
        }, 300);
    }, 200);
}

    showCurrentDialog() {
        const scene = this.story[this.currentSceneIndex];
        const dialog = scene.dialogs[this.currentDialogIndex];
        if (!dialog) return;

        this.stopCurrentAnimation();
        this.elements.speakerName.textContent = dialog.speaker;

        const colors = { Nova: "#00d2ff", Максим: "#ff9f43", София: "#ff6b6b", Лёша: "#54a0ff", Катя: "#00d2b5" };
        if (this.elements.speakerName) this.elements.speakerName.style.color = colors[dialog.speaker] || "#ffffff";

        if (dialog.showCharacter !== undefined) {
            if (dialog.showCharacter) this.showSingleCharacter(dialog.showCharacter, dialog.emotion);
            else this.hideAllCharacters();
        }

        if (dialog.emotion) {
            const speakerId = this.getCharacterIdByName(dialog.speaker);
            if (speakerId) this.changeCharacterEmotion(speakerId, dialog.emotion);
        }

        this.addToHistory(dialog.speaker, dialog.text);
        let text = dialog.text;
        if (typeof text === "function") text = text.call(this);

        if (dialog.choices && dialog.choices.length > 0) {
            this.showTextInstantly(text);
            setTimeout(() => {
                this.displayChoices(dialog.choices);
                this.elements.choicesContainer.classList.add("active");
            }, 300);
        } else {
            this.typeText(text);
        }
    }

    getCharacterIdByName(name) {
        const map = { Максим: "timlid", София: "hr", Лёша: "sysadmin", Катя: "senior_dev", Nova: "nova" };
        return map[name] || null;
    }
displayChoices(choices) {
    this.elements.choicesContainer.innerHTML = "";
    this.elements.choicesContainer.classList.add("active");
    
    choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.className = "choice-btn";
        
        if (index < 9) {
            const keyBadge = document.createElement("span");
            keyBadge.className = "key-badge";
            keyBadge.textContent = index + 1;
            keyBadge.style.cssText = `display: inline-block; width: 24px; height: 24px; background: rgba(0,210,255,0.3); border: 1px solid #00d2ff; border-radius: 6px; text-align: center; line-height: 24px; font-size: 13px; margin-right: 12px; color: #00d2ff; font-weight: bold;`;
            button.prepend(keyBadge);
        }
        
        button.appendChild(document.createTextNode(choice.text));
        button.addEventListener("click", (e) => {
            e.stopPropagation();
            button.style.transform = "scale(0.95)";
            setTimeout(() => this.handleChoice(choice), 200);
        });
        this.elements.choicesContainer.appendChild(button);
    });
}
handleChoice(choice) {
    console.log("✅ Выбран вариант:", choice.text);
    console.log("➡ nextScene:", choice.nextScene);
    
    this.elements.choicesContainer.classList.remove("active");
    this.elements.choicesContainer.innerHTML = "";
    this.elements.dialogText.innerHTML = "";

    if (choice.kpiEffect) {
        for (const [kpi, change] of Object.entries(choice.kpiEffect)) {
            this.updateKPI(kpi, change);
        }
    }
    if (choice.relationEffect) {
        for (const [charId, change] of Object.entries(choice.relationEffect)) {
            if (change !== 0) this.updateRelation(charId, change);
        }
    }
    if (choice.effect) {
        if (choice.effect.mentor) {
            this.chosenPath = choice.text;
            this.chosenMentor = choice.effect.mentor;
            console.log(`📌 Выбран путь: ${this.chosenPath}, наставник: ${this.chosenMentor}`);
        }
        if (choice.effect.relations) {
            for (const [charId, change] of Object.entries(choice.effect.relations)) {
                if (change !== 0) this.updateRelation(charId, change);
            }
        }
    }

    // ✅ Сохраняем прогресс
    this.saveProgress();
    
    if (choice.nextScene) {
        console.log(`🚀 Вызываем loadSceneById с: ${choice.nextScene}`);
        this.loadSceneById(choice.nextScene);
    } else {
        console.warn("⚠️ Нет nextScene у выбора!");
    }
}

    // ==================== ТЕКСТ И ПЕЧАТЬ ====================

    typeText(text) {
        if (this.isTyping) return;
        this.isTyping = true;
        this.elements.dialogText.innerHTML = "";
        this.elements.typingIndicator.style.display = "block";
        let i = 0;
        const typeCharacter = () => {
            if (i < text.length) { this.elements.dialogText.innerHTML += text.charAt(i); i++; }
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
        this.elements.typingIndicator.style.display = "none";
        this.showClickHint();
    }

    stopCurrentAnimation() {
        if (this.typingInterval) { clearInterval(this.typingInterval); this.typingInterval = null; }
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

    // ==================== ФОН И ПЕРСОНАЖИ ====================

    updateBackground(bgName) {
        const bgElement = this.elements.background;
        const imageUrl = this.images.backgrounds[bgName];
        bgElement.style.opacity = "0";
        setTimeout(() => {
            if (imageUrl) {
                bgElement.style.backgroundImage = `url('${imageUrl}')`;
                bgElement.style.backgroundSize = "cover";
                bgElement.style.backgroundPosition = "center";
            } else {
                const gradients = { office: "linear-gradient(180deg, #2c3e50 0%, #3498db 100%)", lobby: "linear-gradient(180deg, #1e1e2f 0%, #2a2a40 100%)", morning: "linear-gradient(180deg, #0a1a2d 0%, #1a3a5f 100%)" };
                bgElement.style.background = gradients[bgName] || gradients.office;
            }
            bgElement.style.transition = "opacity 0.8s ease";
            bgElement.style.opacity = "1";
        }, 300);
    }

    updateCharacters(characterIds) {
        const container = this.elements.charactersContainer;
        container.innerHTML = "";
        if (!characterIds || characterIds.length === 0) return;
        characterIds.forEach((charId, index) => {
            const characterDiv = this.createCharacterElement(charId);
            container.appendChild(characterDiv);
            setTimeout(() => {
                characterDiv.style.opacity = "0";
                characterDiv.style.transform = "translateY(50px)";
                characterDiv.style.transition = "opacity 0.5s ease, transform 0.5s ease";
                requestAnimationFrame(() => { characterDiv.style.opacity = "1"; characterDiv.style.transform = "translateY(0)"; });
            }, 300 + index * 150);
        });
    }

    createCharacterElement(charId, emotion = null) {
        const characterDiv = document.createElement("div");
        characterDiv.className = `character ${charId}`;
        characterDiv.id = `character-${charId}`;
        const img = document.createElement("img");
        img.className = "character-sprite";
        img.alt = charId;
        const targetEmotion = emotion || "normal";
        if (this.images.characters[charId] && this.images.characters[charId][targetEmotion]) {
            img.src = this.images.characters[charId][targetEmotion];
            img.dataset.currentEmotion = targetEmotion;
        } else {
            img.style.width = "220px"; img.style.height = "280px";
            img.style.backgroundColor = this.relations[charId]?.color || "#667eea";
            img.style.borderRadius = "20px"; img.style.display = "flex";
            img.style.alignItems = "center"; img.style.justifyContent = "center";
            img.style.color = "white"; img.style.fontSize = "3rem";
            const emojis = { nova: "👩‍💼", timlid: "👨‍💼", hr: "👩‍💼", sysadmin: "👨‍🔧", senior_dev: "👩‍💻" };
            img.textContent = emojis[charId] || "👤";
        }
        characterDiv.appendChild(img);
        return characterDiv;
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

 hideAllCharacters() {
    this.elements.charactersContainer.innerHTML = "";
}

    // ==================== ЖУРНАЛ ====================

    addToHistory(speaker, text) {
        this.dialogHistory.push({
            speaker: speaker,
            text: text,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        });
        if (this.elements.dialogLog && !this.elements.dialogLog.classList.contains("hidden")) this.updateLogDisplay();
    }

    updateLogDisplay() {
        if (!this.elements.logContent) return;
        this.elements.logContent.innerHTML = "";
        this.dialogHistory.forEach((entry) => {
            const logEntry = document.createElement("div");
            logEntry.style.cssText = `margin-bottom:15px;padding:12px;background:rgba(255,255,255,0.05);border-radius:8px;border-left:3px solid ${entry.speaker === "Nova" ? "#00d2ff" : "#ffd700"}`;
            logEntry.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:5px;"><strong style="color:${entry.speaker === "Nova" ? "#00d2ff" : "#ffd700"}">${entry.speaker}</strong><span style="color:rgba(255,255,255,0.4);font-size:0.7rem">${entry.timestamp}</span></div><div style="color:white;font-size:0.9rem">${entry.text}</div>`;
            this.elements.logContent.appendChild(logEntry);
        });
        this.elements.logContent.scrollTop = this.elements.logContent.scrollHeight;
    }

    toggleDialogLog() {
        if (!this.elements.dialogLog) return;
        const isHidden = this.elements.dialogLog.classList.contains("hidden");
        if (isHidden) {
            this.elements.dialogLog.classList.remove("hidden");
            this.updateLogDisplay();
            document.body.style.overflow = "hidden";
        } else {
            this.elements.dialogLog.classList.add("hidden");
            document.body.style.overflow = "";
        }
    }

    // ==================== ОБРАБОТЧИКИ ====================

    setupEventListeners() {
        document.addEventListener("click", (e) => {
            const hasActiveChoices = this.elements.choicesContainer.classList.contains("active") && this.elements.choicesContainer.children.length > 0;
            if (hasActiveChoices) {
                if (e.target.closest(".choice-btn") || e.target.closest("#choices")) return;
                this.showChoiceHint();
                return;
            }
            if (e.target.closest(".dialog-controls") || e.target.closest(".menu-btn")) return;
            if (!this.elements.pauseMenu.classList.contains("hidden") || !this.elements.dialogLog.classList.contains("hidden")) return;
            this.showClickAnimation(e.clientX, e.clientY);
            this.nextDialog();
        });

        this.elements.menuBtn.addEventListener("click", (e) => { e.stopPropagation(); this.togglePauseMenu(); });
        this.elements.continueBtn.addEventListener("click", (e) => { e.stopPropagation(); this.togglePauseMenu(); });
        this.elements.mainmenuBtn.addEventListener("click", (e) => { e.stopPropagation(); window.location.href = "menu.html"; });
        this.elements.restartBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (confirm("Начать блок заново?")) {
                Object.keys(this.relations).forEach((key) => { this.relations[key].value = 0; });
                this.kpi = { speed: 50, quality: 50, communication: 50, initiative: 50 };
                this.chosenPath = null; this.chosenMentor = null;
                this.updateRelationsDisplay(); this.updateKPIDisplay();
                this.dialogHistory = []; this.loadSceneById("intro");
                this.togglePauseMenu();
            }
        });
        if (this.elements.logBtn) this.elements.logBtn.addEventListener("click", (e) => { e.stopPropagation(); this.toggleDialogLog(); });
        if (this.elements.closeLog) this.elements.closeLog.addEventListener("click", (e) => { e.stopPropagation(); this.toggleDialogLog(); });
        document.addEventListener("keydown", (e) => this.handleKeyPress(e));
    }

    handleKeyPress(e) {
        const hasActiveChoices = this.elements.choicesContainer.classList.contains("active") && this.elements.choicesContainer.children.length > 0;
        if (hasActiveChoices) {
            if (e.key >= "1" && e.key <= "9") {
                e.preventDefault();
                const choiceIndex = parseInt(e.key) - 1;
                this.selectChoiceByIndex(choiceIndex);
                return;
            }
            if (e.key === "Enter" || e.key === " " || e.key === "Space") { e.preventDefault(); return; }
        }
        if (!this.elements.pauseMenu.classList.contains("hidden") || !this.elements.dialogLog.classList.contains("hidden")) return;
        switch (e.key) {
            case "Enter": case " ": case "Space": case "ArrowRight": e.preventDefault(); this.nextDialog(); break;
            case "Escape": e.preventDefault(); this.togglePauseMenu(); break;
            case "l": case "L": if (e.ctrlKey) { e.preventDefault(); this.toggleDialogLog(); } break;
        }
    }

    selectChoiceByIndex(index) {
        const choiceButtons = this.elements.choicesContainer.querySelectorAll(".choice-btn");
        if (index >= 0 && index < choiceButtons.length) {
            const button = choiceButtons[index];
            button.style.transform = "scale(0.95)";
            button.style.backgroundColor = "rgba(0, 210, 255, 0.3)";
            setTimeout(() => button.click(), 150);
        }
    }

    showChoiceHint(customMessage = null) {
        const oldHint = document.querySelector(".choice-hint");
        if (oldHint) oldHint.remove();
        const hint = document.createElement("div");
        hint.className = "choice-hint";
        hint.textContent = customMessage || "⚠️ Сначала сделайте выбор";
        hint.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(255,100,100,0.95);color:white;padding:12px 24px;border-radius:40px;font-size:1rem;font-weight:bold;z-index:10000;pointer-events:none;animation:hintFade 2s ease forwards;`;
        document.body.appendChild(hint);
        setTimeout(() => hint.remove(), 2000);
    }

    showClickAnimation(x, y) {
        const indicator = document.createElement("div");
        indicator.className = "click-indicator";
        indicator.style.left = `${x - 30}px`;
        indicator.style.top = `${y - 30}px`;
        document.body.appendChild(indicator);
        setTimeout(() => indicator.classList.add("active"), 10);
        setTimeout(() => indicator.remove(), 500);
    }

    showClickHint() {
        const oldHint = document.querySelector(".clickable-hint");
        if (oldHint) oldHint.remove();
        const hint = document.createElement("div");
        hint.className = "clickable-hint";
        hint.textContent = "Кликните или нажмите Пробел для продолжения";
        hint.style.opacity = "0";
        this.elements.dialogText.parentElement.appendChild(hint);
        setTimeout(() => { hint.style.transition = "opacity 0.5s ease"; hint.style.opacity = "0.7"; }, 100);
    }

    togglePauseMenu() {
        const isHidden = this.elements.pauseMenu.classList.contains("hidden");
        if (isHidden) {
            this.elements.pauseMenu.classList.remove("hidden");
            this.elements.pauseMenu.style.display = "flex";
            setTimeout(() => { this.elements.pauseMenu.style.opacity = "1"; }, 10);
        } else {
            this.elements.pauseMenu.style.opacity = "0";
            setTimeout(() => { this.elements.pauseMenu.classList.add("hidden"); this.elements.pauseMenu.style.display = "none"; }, 300);
        }
    }

    showInitialAnimations() {
        const dialogWindow = document.querySelector(".dialog-window");
        if (dialogWindow) {
            dialogWindow.style.transform = "translateY(100%)";
            setTimeout(() => {
                dialogWindow.style.transition = "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
                dialogWindow.style.transform = "translateY(0)";
            }, 500);
        }
        const timeDisplay = document.querySelector(".time-display");
        if (timeDisplay) {
            timeDisplay.style.opacity = "0";
            setTimeout(() => { timeDisplay.style.transition = "opacity 1s ease"; timeDisplay.style.opacity = "1"; }, 1000);
        }
    }

    preloadImages() {
        const imageUrls = [];
        Object.values(this.images.backgrounds).forEach(url => imageUrls.push(url));
        Object.values(this.images.characters).forEach(character => { Object.values(character).forEach(url => imageUrls.push(url)); });
        imageUrls.forEach(url => { const img = new Image(); img.src = url; });
    }

    // ==================== СТИЛИ ====================

    addStyles() {
        const style = document.createElement("style");
        style.textContent = `
            .relations-panel { position: absolute; top: 80px; right: 20px; width: 300px; background: rgba(0,0,0,0.7); backdrop-filter: blur(10px); border: 2px solid rgba(0,210,255,0.3); border-radius: 15px; padding: 15px; color: white; z-index: 10; animation: slideIn 0.5s ease; }
            .relations-title { font-weight: bold; text-align: center; color: #ffd700; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 8px; }
            .relation-item { margin-bottom: 12px; display: flex; align-items: center; gap: 8px; position: relative; }
            .relation-name { width: 70px; font-size: 0.9rem; color: #ccc; }
            .relation-bar { flex: 1; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; }
            .relation-fill { height: 100%; width: 0%; transition: width 0.3s ease; border-radius: 4px; }
            .relation-value { width: 40px; font-size: 0.8rem; font-weight: bold; text-align: right; }
            @keyframes slideIn { from { right: -300px; opacity: 0; } to { right: 20px; opacity: 1; } }
            @keyframes slideLeft { from { right: -30px; opacity: 0; } to { right: -40px; opacity: 1; } }
            .key-badge { display: inline-block; width: 24px; height: 24px; background: rgba(0,210,255,0.3); border: 1px solid #00d2ff; border-radius: 6px; text-align: center; line-height: 24px; font-size: 13px; margin-right: 12px; color: #00d2ff; font-weight: bold; }
            @media (max-width: 768px) { .relations-panel { display: none; } }
        `;
        document.head.appendChild(style);
    }

addKPIPanelStyles() {
    const style = document.createElement("style");
    style.textContent = `
        .kpi-panel {
            position: absolute;
            top: 290px;
            right: 20px;
            width: 300px;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(0, 210, 255, 0.3);
            border-radius: 15px;
            padding: 12px;
            color: white;
            z-index: 10;
            font-family: 'Ubuntu', sans-serif;
        }
        .kpi-title {
            text-align: center;
            color: #ffd700;
            margin-bottom: 12px;
            font-size: 1rem;
            font-weight: bold;
            border-bottom: 1px solid rgba(255,255,255,0.2);
            padding-bottom: 8px;
        }
        .kpi-item {
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .kpi-name {
            width: 100px;
            font-size: 0.85rem;
            color: #ccc;
        }
        .kpi-bar {
            flex: 1;
            height: 8px;
            background: rgba(255,255,255,0.1);
            border-radius: 4px;
            overflow: hidden;
        }
        .kpi-fill {
            height: 100%;
            width: 0%;
            transition: width 0.3s ease;
            border-radius: 4px;
            background: linear-gradient(90deg, #00d2ff, #00ff88);
        }
        .kpi-value {
            width: 35px;
            font-size: 0.8rem;
            text-align: right;
            color: #00ff88;
            font-weight: bold;
        }
        @keyframes slideIn {
            from { right: -300px; opacity: 0; }
            to { right: 20px; opacity: 1; }
        }
        @media (max-width: 768px) {
            .kpi-panel { display: none; }
        }
    `;
    document.head.appendChild(style);
}

    addAnimationsStyles() {
        const style = document.createElement("style");
        style.textContent = `
            .text-appear { animation: text-appear 0.3s ease-out; }
            .typing-complete { animation: typing-complete 0.2s ease-out; }
            .clickable-hint { position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); color: rgba(0,210,255,0.7); font-size: 0.8rem; animation: pulse-gentle 2s infinite; white-space: nowrap; }
            @keyframes text-appear { 0% { opacity: 0; transform: translateY(5px); } 100% { opacity: 1; transform: translateY(0); } }
            @keyframes typing-complete { 0% { filter: brightness(1.1); } 100% { filter: brightness(1); } }
            @keyframes pulse-gentle { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
            @keyframes hintFade { 0% { opacity: 0; transform: translate(-50%, -30%); } 15% { opacity: 1; transform: translate(-50%, -50%); } 85% { opacity: 1; transform: translate(-50%, -50%); } 100% { opacity: 0; transform: translate(-50%, -70%); } }
            @keyframes fadeOut { 0% { opacity: 1; } 70% { opacity: 1; } 100% { opacity: 0; display: none; } }
        `;
        document.head.appendChild(style);
    }

    addChoiceStyles() {
        const style = document.createElement("style");
        style.id = "choice-styles";
        style.textContent = `
            #choices.active::before { content: 'Выберите вариант (1-4)'; position: absolute; top: -40px; left: 50%; transform: translateX(-50%); color: rgba(255,255,255,0.8); font-size: 0.85rem; white-space: nowrap; background: rgba(0,0,0,0.6); padding: 6px 16px; border-radius: 30px; backdrop-filter: blur(5px); border: 1px solid rgba(0,210,255,0.3); }
            .choice-btn { position: relative; padding: 14px 20px !important; font-size: 1rem; display: flex; align-items: center; }
            .choice-btn:focus-visible { outline: 3px solid #00d2ff; outline-offset: 2px; transform: scale(1.02); }
            .choice-btn:hover .key-badge { background: rgba(0,210,255,0.5); transform: scale(1.1); }
            .click-indicator { position: absolute; width: 60px; height: 60px; border-radius: 50%; background: rgba(0,210,255,0.3); border: 2px solid rgba(0,210,255,0.6); transform: scale(0); transition: transform 0.3s ease, opacity 0.3s ease; pointer-events: none; z-index: 1000; }
            .click-indicator.active { transform: scale(2); opacity: 0; }
        `;
        document.head.appendChild(style);
    }

    addLogStyles() {
        const style = document.createElement("style");
        style.id = "log-styles";
        style.textContent = `
            #dialog-log { position: fixed; top: 0; right: -500px; width: 450px; height: 100vh; background: rgba(10,10,25,0.98); backdrop-filter: blur(15px); border-left: 3px solid #00d2ff; transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1); z-index: 10000; display: flex; flex-direction: column; color: white; }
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
}

// ==================== ЗАПУСК ====================
window.addEventListener("load", () => {
    console.log("=== БЛОК 4: KPI + СИМУЛЯТОР ДНЯ ===");
    try {
        const game = new KPISimulatorBlock();
        window.game = game;
        console.log("✅ Блок 4 успешно запущен!");
    } catch (error) {
        console.error("❌ Ошибка запуска:", error);
    }
});