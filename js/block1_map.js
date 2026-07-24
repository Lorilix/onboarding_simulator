window.addEventListener("load", () => {
    console.log("=== БЛОК 1: КАРТА СВЯЗЕЙ ===");

    try {
        const game = new RelationsMapBlock();
        window.game = game;
        console.log("✅ Блок 1 успешно запущен!");
    } catch (error) {
        console.error("❌ Ошибка запуска:", error);
    }
});

class RelationsMapBlock {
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

        // === СИСТЕМА ОТНОШЕНИЙ — ПЕРЕНЕСИ СЮДА! ===
        this.relations = {
            timlid: { name: "Максим", value: 0, color: "#ff9f43" },
            hr: { name: "София", value: 0, color: "#ff6b6b" },
            sysadmin: { name: "Лёша", value: 0, color: "#54a0ff" },
            senior_dev: { name: "Катя", value: 0, color: "#00d2b5" },
        };

        // Статистика правильных ответов
        this.stats = {
            correct: 0,
            total: 0,
            hints: 0,
        };

        // Фразы персонажей для разных уровней отношений
        this.relationPhrases = {
            timlid: {
                high: [
                    "Ого, ты реально круто соображаешь!",
                    "С тобой приятно работать, не тупишь!",
                    "Вот это скорость! Ты вообще всё схватываешь на лету!",
                    "Молоток, так держать!",
                    "Глаз радуется, когда такие новички приходят",
                ],
                medium: [
                    "Ну, рабоче-крестьянски...",
                    "Бывает лучше, бывает хуже",
                    "Нормально, но я в тебя больше верю",
                    "Окей, но в следующий раз быстрее",
                    "Сойдёт, хотя могло быть и побыстрее",
                ],
                low: [
                    "Слушай, ну что за дела?",
                    "Разочаровываешь, если честно",
                    "Я жду большего от тебя",
                    "Ну как так можно?",
                    "Будь повнимательнее, прошу",
                ],
            },
            hr: {
                high: [
                    "Какой ты милый! И сообразительный!",
                    "Идеально! Я прямо горжусь, что тебя наняли!",
                    "Ты просто прелесть, всё правильно сделал!",
                    "Вот это подход! Молодец!",
                    "Душой компании будешь, я чувствую!",
                ],
                medium: [
                    "Хорошо, но давай по процедурам",
                    "Неплохо, могли бы улыбаться пошире",
                    "Вежливо, но можно и поэнергичнее",
                    "Ок, хотя правила писаны не просто так",
                    "Приемлемо, но я в тебя верю больше",
                ],
                low: [
                    "Ой, а так нельзя...",
                    "Нарушаешь регламент, мне грустно",
                    "Не по-человечески как-то",
                    "Давай без самодеятельности",
                    "Эх, расстраиваешь",
                ],
            },
            sysadmin: {
                high: [
                    "О! Свой человек! Уважаю!",
                    "Гениально! Ты просто гений!",
                    "С тобой кайф работать, реально",
                    "Вот это я понимаю, правильный подход!",
                    "Респект! Ты шаришь!",
                ],
                medium: [
                    "Ну, норм, бывает и лучше",
                    "Работает и ладно",
                    "Документацию бы почитал на досуге",
                    "Сойдёт, но не идеал",
                    "Ок, хотя мог бы и сам догадаться",
                ],
                low: [
                    "Эх, ну ты чего?",
                    "Расстраиваешь, если честно",
                    "Да ладно, серьёзно?",
                    "Совсем не туда...",
                    "Печалька, переделывай",
                ],
            },
            senior_dev: {
                high: [
                    "Вау! Ты реально растешь на глазах!",
                    "Горжусь тобой, отличное решение!",
                    "Умничка! Именно так и надо!",
                    "С тобой приятно код писать!",
                    "Звезда, а не новичок!",
                ],
                medium: [
                    "Неплохо, но я в тебя больше верю",
                    "Можно лучше, подумай ещё",
                    "Работает, хотя есть нюансы",
                    "Ок, давай в следующий раз глубже копай",
                    "Нормально, но я бы сделала иначе",
                ],
                low: [
                    "Ой, грустно-грустно...",
                    "Не ожидала от тебя такого",
                    "Давай разбираться, что пошло не так",
                    "Эх, переделывай, милый",
                    "Разочаровал, если честно",
                ],
            },
        };

        this.images = {
            backgrounds: {
                office: "assets/backgrounds/office.webp",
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

        // Находим все DOM элементы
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
        };

        // Сюжет для блока 1 с отношениями
        this.story = this.createStory();
        // Инициализация
        this.init();
    }

init() {
    console.log('🗺️ Блок "Карта связей" инициализирован');
    this.addStyles();
    this.addAnimationsStyles();
    this.addChoiceStyles();
    this.addLogStyles();
    this.preloadImages();
     this.setupMobileRelations();
    this.setupMobileKPI();
    // Загружаем прогресс (теперь this.story уже существует!)
    const hasSave = this.loadProgress();
    
    if (hasSave && this.currentSceneId) {
        // Если есть сохранение — загружаем сохранённую сцену
        console.log(`🔄 Загружаем сохранённую сцену: ${this.currentSceneId}, диалог ${this.currentDialogIndex}`);
        this.loadSceneById(this.currentSceneId);
    } else {
        // Иначе начинаем с intro
        console.log("🔄 Начинаем с intro");
        this.loadSceneById("intro");
    }
    
    this.setupEventListeners();
    this.setupMobileRelations();
    this.updateRelationsDisplay();
    this.showInitialAnimations();
}
// ==================== МОБИЛЬНЫЕ ПАНЕЛИ ====================

setupMobileRelations() {
    const toggleBtn = document.getElementById('relations-toggle');
    if (!toggleBtn) {
        console.warn('⚠️ Кнопка отношений не найдена');
        return;
    }
    
    // Создаём оверлей
    let overlay = document.getElementById('relations-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'relations-overlay';
        overlay.id = 'relations-overlay';
        document.body.appendChild(overlay);
    }
    
    // Создаём мобильную панель
    let mobilePanel = document.getElementById('relations-panel-mobile');
    if (!mobilePanel) {
        mobilePanel = document.createElement('div');
        mobilePanel.className = 'relations-panel-mobile';
        mobilePanel.id = 'relations-panel-mobile';
        document.body.appendChild(mobilePanel);
    }
    
    // Обновляем содержимое панели
    const updatePanel = () => {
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
            updatePanel();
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
    
    // Обновляем при изменении отношений
    const originalUpdate = this.updateRelationsDisplay;
    this.updateRelationsDisplay = function() {
        originalUpdate.call(this);
        if (mobilePanel.classList.contains('active')) {
            updatePanel();
        }
    };
    
    this.mobileRelPanel = mobilePanel;
    this.updateMobileRelPanel = updatePanel;
}

setupMobileKPI() {
    const toggleBtn = document.getElementById('kpi-toggle');
    if (!toggleBtn) {
        console.warn('⚠️ Кнопка KPI не найдена');
        return;
    }
    
    // Используем тот же оверлей
    let overlay = document.getElementById('relations-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'relations-overlay';
        overlay.id = 'relations-overlay';
        document.body.appendChild(overlay);
    }
    
    // Создаём мобильную панель KPI
    let mobilePanel = document.getElementById('kpi-panel-mobile');
    if (!mobilePanel) {
        mobilePanel = document.createElement('div');
        mobilePanel.className = 'kpi-panel-mobile';
        mobilePanel.id = 'kpi-panel-mobile';
        document.body.appendChild(mobilePanel);
    }
    
    // Обновляем содержимое панели
    const updatePanel = () => {
        const originalPanel = document.querySelector('.kpi-panel');
        
        mobilePanel.innerHTML = '';
        
        const title = document.createElement('div');
        title.className = 'kpi-title';
        title.textContent = '📊 KPI показатели';
        mobilePanel.appendChild(title);
        
        if (originalPanel) {
            const items = originalPanel.querySelectorAll('.kpi-item');
            items.forEach(item => {
                mobilePanel.appendChild(item.cloneNode(true));
            });
        } else {
            // Если панели нет, создаём из данных
            this.buildMobileKPIPanel(mobilePanel);
        }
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
            updatePanel();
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
    
    // Обновляем при изменении KPI
    const originalUpdate = this.updateKPIDisplay;
    this.updateKPIDisplay = function() {
        originalUpdate.call(this);
        if (mobilePanel.classList.contains('active')) {
            updatePanel();
        }
    };
    
    this.mobileKpiPanel = mobilePanel;
    this.updateMobileKpiPanel = updatePanel;
}

buildMobileKPIPanel(container) {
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
 saveProgress() {
    // Определяем текущую сцену
    let lastSceneId = this.currentSceneId;
    let lastDialogIndex = this.currentDialogIndex;

    // Если мы на финале, сохраняем специальный флаг
    if (this.currentSceneId === "final_results") {
        // Можно сохранить флаг, что блок пройден
        localStorage.setItem("neocode_block1_completed", "true");
    }

    const saveData = {
        relations: this.relations,
        stats: this.stats,
        dialogHistory: this.dialogHistory,
        lastBlock: "relations_map",
        lastSceneId: lastSceneId,
        lastDialogIndex: lastDialogIndex,
        timestamp: Date.now(),
        version: "1.0",
    };

    localStorage.setItem("neocode_save", JSON.stringify(saveData));
    console.log(`💾 Прогресс сохранён: сцена "${lastSceneId}", диалог ${lastDialogIndex}`);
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
    // Загрузка прогресса

    // Очистка сохранения (при перезапуске)
    clearProgress() {
        localStorage.removeItem("neocode_save");
        console.log("🗑️ Сохранение удалено");
    }
    // === СИСТЕМА ОТНОШЕНИЙ ===

    // Обновление отношений
    updateRelation(characterId, change, reason = "") {
        if (!this.relations[characterId]) return;

        const oldValue = this.relations[characterId].value;
        let newValue = oldValue + change;

        // Ограничиваем от -50 до 100
        newValue = Math.max(-50, Math.min(100, newValue));
        this.relations[characterId].value = newValue;

        console.log(
            `❤️ ${this.relations[characterId].name}: ${oldValue} → ${newValue} (${change > 0 ? "+" : ""}${change}) ${reason ? "- " + reason : ""}`,
        );

        // Обновляем отображение
        this.updateRelationsDisplay();

        // Показываем анимацию изменения
        this.showRelationChange(characterId, change);

        // Меняем эмоцию персонажа
        if (change > 0) {
            this.changeCharacterEmotion(characterId, "smile");
        } else if (change < 0) {
            if (characterId === "timlid")
                this.changeCharacterEmotion(characterId, "angry");
            else if (characterId === "hr")
                this.changeCharacterEmotion(characterId, "upset");
            else if (characterId === "sysadmin")
                this.changeCharacterEmotion(characterId, "annoyed");
            else if (characterId === "senior_dev")
                this.changeCharacterEmotion(characterId, "disappointed");
        }

        // Показываем фразу персонажа в зависимости от уровня отношений
        if (Math.abs(change) > 0) {
            this.showRelationPhrase(characterId, newValue);
        }
        this.saveProgress();
    }

    // Смена эмоции персонажа
    // Смена эмоции персонажа и цвета имени
    changeCharacterEmotion(characterId, emotion) {
        const character = document.getElementById(`character-${characterId}`);
        if (!character) return;

        const img = character.querySelector("img");
        if (!img) return;

        // Если эмоция та же — не меняем
        if (img.dataset.currentEmotion === emotion) return;

        const newSrc = this.images.characters[characterId]?.[emotion];
        if (!newSrc) return;

        // Плавное исчезновение
        img.style.transition = "opacity 0.2s ease";
        img.style.opacity = "0";
        const colors = {
            timlid: "#ff9f43",
            hr: "#ff6b6b",
            sysadmin: "#54a0ff",
            senior_dev: "#00d2b5",
            nova: "#00d2ff",
            Рассказчик: "#ffd700",
            Знакомство: "#ffd700",
            Итоги: "#00d2ff",
        };
        setTimeout(() => {
            img.src = newSrc;
            img.dataset.currentEmotion = emotion;

            // Плавное появление
            setTimeout(() => {
                img.style.opacity = "1";
            }, 50);
        }, 150); // уменьшил задержку для более быстрой смены
    }

    // Обновление панели отношений
    updateRelationsDisplay() {
        const panel = this.elements.relationsPanel;
        if (!panel) return;

        Object.keys(this.relations).forEach((charId) => {
            const rel = this.relations[charId];
            const item = panel.querySelector(
                `.relation-item[data-character="${charId}"]`,
            );
            if (!item) return;

            const fill = item.querySelector(".relation-fill");
            const valueSpan = item.querySelector(".relation-value");

            // Нормализуем значение для ширины (от -50 до 100 → от 0% до 100% с центром в 25%)
            let widthPercent = 0;
            if (rel.value <= -50) widthPercent = 0;
            else if (rel.value >= 100) widthPercent = 100;
            else widthPercent = ((rel.value + 50) / 150) * 100;

            fill.style.width = `${widthPercent}%`;

            // Меняем цвет в зависимости от значения
            if (rel.value >= 50)
                fill.style.background = "linear-gradient(90deg, #00ff88, #00ffaa)";
            else if (rel.value >= 20)
                fill.style.background = "linear-gradient(90deg, #00d2ff, #3a7bd5)";
            else if (rel.value >= 0)
                fill.style.background = "linear-gradient(90deg, #ffd700, #ffaa00)";
            else fill.style.background = "linear-gradient(90deg, #ff6b6b, #ff4757)";

            valueSpan.textContent = rel.value > 0 ? `+${rel.value}` : rel.value;
            valueSpan.style.color = rel.value >= 0 ? "#00ff88" : "#ff6b6b";
        });
    }

    // Анимация изменения отношений
    showRelationChange(characterId, change) {
        const panel = this.elements.relationsPanel;
        if (!panel) return;

        const item = panel.querySelector(
            `.relation-item[data-character="${characterId}"]`,
        );
        if (!item) return;

        const badge = document.createElement("span");
        badge.className = "relation-change";
        badge.textContent = change > 0 ? `+${change}` : change;
        badge.style.cssText = `
            position: absolute;
            right: -30px;
            top: 50%;
            transform: translateY(-50%);
            color: ${change > 0 ? "#00ff88" : "#ff6b6b"};
            font-weight: bold;
            animation: slideLeft 0.5s ease forwards;
        `;

        item.style.position = "relative";
        item.appendChild(badge);

        setTimeout(() => badge.remove(), 500);
    }

    // Загрузка прогресса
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
    // Очистка сохранения
    clearProgress() {
        localStorage.removeItem("neocode_save");
        console.log("🗑️ Сохранение удалено");
    }

    // Полное обновление сохранения после каждого изменения отношений
    updateAndSave() {
        this.updateRelationsDisplay();
        this.saveProgress();
    }
    // Фраза персонажа в зависимости от отношений
    // Фраза персонажа в зависимости от отношений
    showRelationPhrase(characterId, value) {
        const rel = this.relations[characterId];
        let level = "medium";
        if (value >= 50) level = "high";
        else if (value <= 0) level = "low";

        const phrases = this.relationPhrases[characterId][level];
        const phrase = phrases[Math.floor(Math.random() * phrases.length)];

        // Цвета для каждого персонажа (те же, что и в панели отношений)
        const colors = {
            timlid: "#ff9f43",
            hr: "#ff6b6b",
            sysadmin: "#54a0ff",
            senior_dev: "#00d2b5",
            nova: "#00d2ff",
        };

        // Показываем фразу в виде всплывающей подсказки
        const bubble = document.createElement("div");
        bubble.className = "phrase-bubble";
        bubble.textContent = phrase;
        bubble.style.cssText = `
        position: fixed;
        bottom: 200px;
        right: 50px;
        background: ${colors[characterId] || rel.color};
        color: white;
        padding: 10px 20px;
        border-radius: 20px 20px 0 20px;
        font-size: 0.9rem;
        max-width: 200px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: bubbleAppear 0.3s ease, bubbleFade 2s ease 2s forwards;
        z-index: 1000;
    `;

        document.body.appendChild(bubble);
        setTimeout(() => bubble.remove(), 2500);
    }

    // === СЮЖЕТ ===

    createStory() {
        return [
            // === ВСТУПЛЕНИЕ ===
            {
                id: "intro",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Приветствую! Ты как раз вовремя. Я тренировалась вести людей по лабиринту корпоративных связей.",
                        emotion: "laugh",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: 'Блок "Карта связей" поможет разобраться, кто в компании за что отвечает. Знакомая ситуация: ноутбук сломался, а вы бежите к тимлиду, но это совсем не к нему.',
                        emotion: "smile",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Давайте знакомиться с командой. У нас собрались колоритные специалисты:",
                        emotion: "normal",
                        choices: null,
                    },
                    {
                        speaker: "Знакомство",
                        text: "👨‍💼 Максим - тимлид. Отвечает за задачи и процессы. Строгий, но справедливый. Ценит порядок и планирование.\n\n👩‍💼 София - HR. Специалист по корпоративным отношениям. Поможет с документами, выслушает, поддержит.\n\n👨‍🔧 Лёша - сисадмин. Эксперт по железу и сетям. Говорит немного, но по существу. Если что-то не включается, пищит или искрит - это к нему.\n\n👩‍💻 Катя - старший разработчик. Наставник с многолетним опытом. Проводит код-ревью требовательно, но справедливо. Доброжелательна, если подходить с уважением.",
                        emotion: null,
                        choices: [
                            {
                                text: "Понял, можно начинать",
                                nextScene: "task1_notebook",
                                emotion: "smile",
                            },
                            {
                                text: "Расскажите подробнее о каждом",
                                nextScene: "characters_detail",
                                emotion: "thinking",
                            },
                        ],
                    },
                ],
            },

            // === ДЕТАЛЬНО О ПЕРСОНАЖАХ ===
            {
                id: "characters_detail",
                background: "office",
                characters: [],
                singleCharacterMode: true,
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Чтобы не запутаться, расскажу о каждом подробнее. У всех свой характер и зона ответственности:",
                        emotion: "normal",
                        showCharacter: "nova",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Вот Максим — тимлид. Отвечает за задачи и процессы.",
                        emotion: "normal",
                        showCharacter: "timlid",
                        choices: null,
                    },
                    {
                        speaker: "Максим",
                        text: "Я отвечаю за то, чтобы задачи не застаивались. Если нужно согласовать сроки, приоритеты или понять общую картину — приходите. Только без паники, пожалуйста.",
                        emotion: "smile",
                        showCharacter: "timlid",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "А это София — HR. Эксперт по корпоративным отношениям.",
                        emotion: "normal",
                        showCharacter: "hr",
                        choices: null,
                    },
                    {
                        speaker: "София",
                        text: "Я занимаюсь людьми. Слежу, чтобы всем было комфортно. Больничные, отпуска, документы или просто поддержка — обращайтесь. У меня есть вкусные печеньки, кстати!",
                        emotion: "happy",
                        showCharacter: "hr",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Лёша — сисадмин. Специалист по железу и сетям.",
                        emotion: "normal",
                        showCharacter: "sysadmin",
                        choices: null,
                    },
                    {
                        speaker: "Лёша",
                        text: "Техника, доступы, серверы, оборудование. Ноутбук не загружается — ко мне. Клавиатура сломалась — ко мне. Интернет пропал — снова ко мне. Только сначала попробуйте поискать решение самостоятельно, хорошо? У меня и так много заявок.",
                        emotion: "smile",
                        showCharacter: "sysadmin",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "И Катя — старший разработчик. Наставник с многолетним опытом.",
                        emotion: "normal",
                        showCharacter: "senior_dev",
                        choices: null,
                    },
                    {
                        speaker: "Катя",
                        text: "По коду и техническим вопросам — это ко мне. Git конфликтует? Архитектура вызывает вопросы? Нужно код-ревью? Приходите, разберёмся. Я бываю строга, но только когда код действительно требует доработки.",
                        emotion: "normal",
                        showCharacter: "senior_dev",
                        choices: [
                            {
                                text: "Теперь всё понятно",
                                nextScene: "task1_notebook",
                                emotion: "smile",
                            },
                        ],
                    },
                ],
            },

            // === ЗАДАНИЕ 1: Сломался ноутбук ===
            {
                id: "task1_notebook",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Начнём с простого.",
                        emotion: "smile",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Классическая ситуация: вы включили ноутбук, а он выдал синий экран и выключился. После обновления система дала сбой.",
                        emotion: "thinking",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Ваши действия? К кому обратиться?",
                        emotion: "thinking",
                        choices: [
                            {
                                text: "👨‍💼 К Максиму — он руководитель, пусть решает",
                                nextScene: "task1_result_timlid",
                                character: "timlid",
                                change: -5,
                                correct: false,
                                reason: "Тимлид не занимается ремонтом техники",
                            },
                            {
                                text: "👩‍💼 К Софии — она добрая, поможет",
                                nextScene: "task1_result_hr",
                                character: "hr",
                                change: -5,
                                correct: false,
                                reason: "HR не ремонтирует ноутбуки",
                            },
                            {
                                text: "👨‍🔧 К Лёше — он сисадмин",
                                nextScene: "task1_result_sysadmin",
                                character: "sysadmin",
                                change: 15,
                                correct: true,
                                reason: "Верно! Сисадмин отвечает за технику",
                            },
                            {
                                text: "👩‍💻 К Кате — она опытная, подскажет",
                                nextScene: "task1_result_seniordev",
                                character: "senior_dev",
                                change: 0,
                                correct: false,
                                reason: "Катя помогает с кодом, не с оборудованием",
                            },
                        ],
                    },
                ],
            },

            // Результаты задания 1
            {
                id: "task1_result_sysadmin",
                background: "office",
                characters: ["sysadmin", "nova"],
                dialogs: [
                    {
                        speaker: "Лёша",
                        text: "Отлично, что сразу пришли. Давайте посмотрим. Перезагружу в безопасном режиме, откачу обновление... Готово. Работает. Правильно, что обратились по адресу.",
                        emotion: "normal",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Верный выбор! Лёша быстро всё починил. Если бы вы пошли к Максиму, он бы всё равно направил к Лёше, только время потеряли бы.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Дальше",
                                nextScene: "task2_repo",
                            },
                        ],
                    },
                ],
                
            },
            {
                id: "task1_result_timlid",
                background: "office",
                characters: ["timlid"],
                dialogs: [
                    {
                        speaker: "Максим",
                        text: "Я понимаю, что я руководитель, но ремонтом техники занимается Лёша. Обратитесь к нему. И побыстрее, у нас ещё есть задачи на сегодня.",
                        emotion: "normal",
                        choices: [
                            {
                                text: "Пойти к Лёше",
                                nextScene: "task1_result_sysadmin",
                            },
                        ],
                    },
                ],
               
            },
            {
                id: "task1_result_hr",
                background: "office",
                characters: ["hr"],
                dialogs: [
                    {
                        speaker: "София",
                        text: "Ой, я бы с радостью помогла, но я не специалист по технике. Могу оформить заявку на новый ноутбук, но это займёт несколько дней. Может, сначала к Лёше сходите? Он быстро чинит.",
                        emotion: "upset",
                        choices: [
                            {
                                text: "Пойти к Лёше",
                                nextScene: "task1_result_sysadmin",
                            },
                        ],
                    },
                ],
               
            },
            {
                id: "task1_result_seniordev",
                background: "office",
                characters: ["senior_dev"],
                dialogs: [
                    {
                        speaker: "Катя",
                        text: "Оборудование? Я больше по программной части. Давайте посмотрю... Хотя нет, это точно к Лёше. Он наш эксперт по железу.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Пойти к Лёше",
                                nextScene: "task1_result_sysadmin",
                            },
                        ],
                    },
                ],
              
            },

            // === ЗАДАНИЕ 2: Доступ к репозиторию ===
            {
                id: "task2_repo",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Задание про доступы.",
                        emotion: "thinking",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Ситуация: вам нужен доступ к репозиторию на GitHub. Без него невозможно работать с кодом.",
                        emotion: "normal",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "К кому обратиться за доступом?",
                        emotion: "thinking",
                        choices: [
                            {
                                text: "👨‍💼 Максим — он выдаёт доступы",
                                nextScene: "task2_result_timlid",
                                character: "timlid",
                                change: 15,
                                correct: true,
                                reason: "Тимлид выдаёт доступы к репозиториям",
                            },
                            {
                                text: "👩‍💼 София — она оформляет документы",
                                nextScene: "task2_result_hr",
                                character: "hr",
                                change: -5,
                                correct: false,
                                reason: "HR не выдаёт доступы к GitHub",
                            },
                            {
                                text: "👨‍🔧 Лёша — он администратор",
                                nextScene: "task2_result_sysadmin",
                                character: "sysadmin",
                                change: -5,
                                correct: false,
                                reason: "Сисадмин не отвечает за GitHub доступы",
                            },
                            {
                                text: "👩‍💻 Катя — она разработчик",
                                nextScene: "task2_result_seniordev",
                                character: "senior_dev",
                                change: 5,
                                correct: false,
                                reason: "Катя может помочь, но формально доступы выдаёт тимлид",
                            },
                        ],
                    },
                ],
            },

            // Результаты задания 2
            {
                id: "task2_result_timlid",
                background: "office",
                characters: ["timlid"],
                dialogs: [
                    {
                        speaker: "Максим",
                        text: "Верно. Доступы к репозиториям — это ко мне. Сейчас настрою. Готово. Можете работать.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Спасибо, продолжаем",
                                nextScene: "task3_sick",
                            },
                        ],
                    },
                ],
            },
            {
                id: "task2_result_hr",
                background: "office",
                characters: ["hr"],
                dialogs: [
                    {
                        speaker: "София",
                        text: "Доступ к GitHub? У меня нет таких полномочий. Это нужно к Максиму. Могу предложить печеньку, чтобы не расстраиваться!",
                        emotion: "upset",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task2_result_timlid",
                            },
                        ],
                    },
                ],
            
            },
            {
                id: "task2_result_sysadmin",
                background: "office",
                characters: ["sysadmin"],
                dialogs: [
                    {
                        speaker: "Лёша",
                        text: "GitHub — это не ко мне. Я отвечаю за серверы, оборудование, сеть. Доступы выдаёт тимлид.",
                        emotion: "annoyed",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task2_result_timlid",
                            },
                        ],
                    },
                ],
            },
            {
                id: "task2_result_seniordev",
                background: "office",
                characters: ["senior_dev"],
                dialogs: [
                    {
                        speaker: "Катя",
                        text: "Я могу добавить вас в некоторые репозитории как коллаборатора, но официально доступы оформляются через Максима. Сделаем так: я пока добавлю, а вы параллельно к Максиму зайдите, чтобы всё было по регламенту.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task2_result_timlid",
                            },
                        ],
                    },
                ],
            },
            // === ЗАДАНИЕ 3: Заболел ===
            {
                id: "task3_sick",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Задание из разряда жизненной ситуации.",
                        emotion: "compassion",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Ситуация: вы проснулись с высокой температурой, горло болит, встать не можете. На работу сегодня не выйти.",
                        emotion: "compassion",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Кого нужно предупредить в первую очередь?",
                        emotion: "thinking",
                        choices: [
                            {
                                text: "👨‍💼 Максима — он перераспределит задачи",
                                nextScene: "task3_result_timlid",
                                character: "timlid",
                                change: 10,
                                correct: true,
                                reason: "Тимлид перераспределит задачи",
                            },
                            {
                                text: "👩‍💼 Софию — она оформит больничный",
                                nextScene: "task3_result_hr",
                                character: "hr",
                                change: 5,
                                correct: false,
                                reason:
                                    "HR нужна для оформления больничного, но сначала предупредите тимлида",
                            },
                            {
                                text: "👨‍🔧 Лёшу — он выдаст технику на дом",
                                nextScene: "task3_result_sysadmin",
                                character: "sysadmin",
                                change: -5,
                                correct: false,
                                reason: "Сисадмину это не нужно",
                            },
                            {
                                text: "👩‍💻 Катю — она наставник",
                                nextScene: "task3_result_seniordev",
                                character: "senior_dev",
                                change: 0,
                                correct: false,
                                reason: "Кате можно сообщить, но сначала тимлид",
                            },
                        ],
                    },
                ],
            },

            // Результаты задания 3
            {
                id: "task3_result_timlid",
                background: "office",
                characters: ["timlid"],
                dialogs: [
                    {
                        speaker: "Максим",
                        text: "Правильно, что предупредили. Я перераспределю задачи. Выздоравливайте!",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Спасибо, продолжаем",
                                nextScene: "task4_conflict",
                            },
                        ],
                    },
                ],
             
            },
            {
                id: "task3_result_hr",
                background: "office",
                characters: ["hr"],
                dialogs: [
                    {
                        speaker: "София",
                        text: "Выздоравливайте! Я оформлю больничный, но сначала нужно было сообщить Максиму — он же задачи перепланирует. Сейчас я ему передам.",
                        emotion: "upset",
                        choices: [
                            {
                                text: "Понял, сообщить Максиму",
                                nextScene: "task3_result_timlid",
                            },
                        ],
                    },
                ],
             
            },
            {
                id: "task3_result_sysadmin",
                background: "office",
                characters: ["sysadmin"],
                dialogs: [
                    {
                        speaker: "Лёша",
                        text: "А я здесь при чём? Вы заболели — это к Максиму или в HR. Я технику на дом не выдаю. Обратитесь к руководителю.",
                        emotion: "annoyed",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task3_result_timlid",
                            },
                        ],
                    },
                ],
               
            },
            {
                id: "task3_result_seniordev",
                background: "office",
                characters: ["senior_dev"],
                dialogs: [
                    {
                        speaker: "Катя",
                        text: "Выздоравливайте! Но сначала сообщите Максиму, он перераспределит задачи. А я пока справлюсь.",
                        emotion: "disappointed",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task3_result_timlid",
                            },
                        ],
                    },
                ],
             
            },

            // === ЗАДАНИЕ 4: Конфликт в коде ===
            {
                id: "task4_conflict",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Git-задача.",
                        emotion: "thinking",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Ситуация: после подтягивания изменений возник конфликт в Git. Непонятно, как его разрешить.",
                        emotion: "normal",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Кто сможет помочь?",
                        emotion: "thinking",
                        choices: [
                            {
                                text: "👨‍💼 Максим — он тимлид",
                                nextScene: "task4_result_timlid",
                                character: "timlid",
                                change: 5,
                                correct: false,
                                reason: "Максим может помочь, но Катя — главный эксперт",
                            },
                            {
                                text: "👩‍💼 София — она поддержит",
                                nextScene: "task4_result_hr",
                                character: "hr",
                                change: -10,
                                correct: false,
                                reason: "HR не помогает с Git",
                            },
                            {
                                text: "👨‍🔧 Лёша — он администратор",
                                nextScene: "task4_result_sysadmin",
                                character: "sysadmin",
                                change: -5,
                                correct: false,
                                reason: "Сисадмин не занимается кодом",
                            },
                            {
                                text: "👩‍💻 Катя — она старший разработчик",
                                nextScene: "task4_result_seniordev",
                                character: "senior_dev",
                                change: 15,
                                correct: true,
                                reason: "Катя — лучший наставник по коду",
                            },
                        ],
                    },
                ],
            },

            // Результаты задания 4
            {
                id: "task4_result_seniordev",
                background: "office",
                characters: ["senior_dev"],
                dialogs: [
                    {
                        speaker: "Катя",
                        text: "Конфликт в Git? Сейчас разберёмся. Здесь нужно принять правильные изменения... Видите? Готово. В следующий раз делайте pull перед началом работы, это поможет избежать конфликтов.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Спасибо, дальше",
                                nextScene: "task5_software",
                            },
                        ],
                    },
                ],
            
            },
            {
                id: "task4_result_timlid",
                background: "office",
                characters: ["timlid"],
                dialogs: [
                    {
                        speaker: "Максим",
                        text: "Git конфликт? Я могу помочь, но Катя в этом разбирается лучше. Она старший разработчик, обратитесь к ней.",
                        emotion: "angry",
                        choices: [
                            {
                                text: "Пойти к Кате",
                                nextScene: "task4_result_seniordev",
                            },
                        ],
                    },
                ],
           
            },
            {
                id: "task4_result_hr",
                background: "office",
                characters: ["hr"],
                dialogs: [
                    {
                        speaker: "София",
                        text: "Git? Я не очень разбираюсь в технических вопросах. Могу предложить психологическую поддержку! А по коду это к Кате или Максиму.",
                        emotion: "upset",
                        choices: [
                            {
                                text: "Пойти к Кате",
                                nextScene: "task4_result_seniordev",
                            },
                        ],
                    },
                ],
             
            },
            {
                id: "task4_result_sysadmin",
                background: "office",
                characters: ["sysadmin"],
                dialogs: [
                    {
                        speaker: "Лёша",
                        text: "Git? Я отвечаю за железо. Могу переустановить Git, но конфликты — это не ко мне. Идите к Кате, она разбирается.",
                        emotion: "annoyed",
                        choices: [
                            {
                                text: "Пойти к Кате",
                                nextScene: "task4_result_seniordev",
                            },
                        ],
                    },
                ],
           
            },

            // === ЗАДАНИЕ 5: Нужен новый софт ===
            {
                id: "task5_software",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Задание про лицензионное ПО.",
                        emotion: "thinking",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "Ситуация: для работы вам нужна лицензия на профессиональную программу. Бесплатной версии недостаточно.",
                        emotion: "normal",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "К кому обращаться за софтом?",
                        emotion: "thinking",
                        choices: [
                            {
                                text: "👨‍💼 Максим — пусть согласует",
                                nextScene: "task5_result_timlid",
                                character: "timlid",
                                change: 5,
                                correct: false,
                                reason: "Максим должен согласовать, но устанавливает Лёша",
                            },
                            {
                                text: "👩‍💼 София — она занимается закупками",
                                nextScene: "task5_result_hr",
                                character: "hr",
                                change: 0,
                                correct: false,
                                reason: "HR не занимается закупкой софта",
                            },
                            {
                                text: "👨‍🔧 Лёша — он отвечает за софт",
                                nextScene: "task5_result_sysadmin",
                                character: "sysadmin",
                                change: 15,
                                correct: true,
                                reason: "Лёша отвечает за софт и лицензии",
                            },
                            {
                                text: "👩‍💻 Катя — она подскажет",
                                nextScene: "task5_result_seniordev",
                                character: "senior_dev",
                                change: 0,
                                correct: false,
                                reason: "Катя подскажет, но лицензию выдаст Лёша",
                            },
                        ],
                    },
                ],
            },

            // Результаты задания 5
            {
                id: "task5_result_sysadmin",
                background: "office",
                characters: ["sysadmin"],
                dialogs: [
                    {
                        speaker: "Лёша",
                        text: "Софт — это ко мне. Какая программа нужна? Проверю наличие лицензии. Если нет — закажем. Дня через три будет. Уже установил.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Дальше",
                                nextScene: "task6_stack",
                            },
                        ],
                    },
                ],
         
            },
            {
                id: "task5_result_timlid",
                background: "office",
                characters: ["timlid"],
                dialogs: [
                    {
                        speaker: "Максим",
                        text: "Программное обеспечение? Я могу согласовать, а установкой занимается Лёша. Идите к нему, скажите, что я одобрил.",
                        emotion: "angry",
                        choices: [
                            {
                                text: "Пойти к Лёше",
                                nextScene: "task5_result_sysadmin",
                            },
                        ],
                    },
                ],
           
            },
            {
                id: "task5_result_hr",
                background: "office",
                characters: ["hr"],
                dialogs: [
                    {
                        speaker: "София",
                        text: "Программы? Это к Лёше. Он у нас отвечает за софт и лицензии. Могу предложить печеньку на время ожидания!",
                        emotion: "upset",
                        choices: [
                            {
                                text: "Пойти к Лёше",
                                nextScene: "task5_result_sysadmin",
                            },
                        ],
                    },
                ],
             
            },
            {
                id: "task5_result_seniordev",
                background: "office",
                characters: ["senior_dev"],
                dialogs: [
                    {
                        speaker: "Катя",
                        text: "Программу? Могу посоветовать, какая лучше подойдёт. А установку и лицензии оформляет Лёша. Идите к нему, скажите, что я рекомендовала.",
                        emotion: "disappointed",
                        choices: [
                            {
                                text: "Пойти к Лёше",
                                nextScene: "task5_result_sysadmin",
                            },
                        ],
                    },
                ],
              
            },

            // === ЗАДАНИЕ 6: Хочешь сменить стек ===
            {
                id: "task6_stack",
                background: "office",
                characters: ["nova"],
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Ситуация: вы хотите изучать новый язык программирования и применять его в рабочих проектах.",
                        emotion: "laugh",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: "С кем обсуждать смену технологического стека?",
                        emotion: "thinking",
                        choices: [
                            {
                                text: "👨‍💼 Максим — он принимает решения",
                                nextScene: "task6_result_timlid",
                                character: "timlid",
                                change: 10,
                                correct: true,
                                reason: "Тимлид решает, какой стек использовать",
                            },
                            {
                                text: "👩‍💼 София — пусть поддержит",
                                nextScene: "task6_result_hr",
                                character: "hr",
                                change: 0,
                                correct: false,
                                reason: "HR поддержит, но не принимает технических решений",
                            },
                            {
                                text: "👨‍🔧 Лёша — ему всё равно",
                                nextScene: "task6_result_sysadmin",
                                character: "sysadmin",
                                change: -5,
                                correct: false,
                                reason: "Сисадмину это не важно",
                            },
                            {
                                text: "👩‍💻 Катя — она наставник",
                                nextScene: "task6_result_seniordev",
                                character: "senior_dev",
                                change: 5,
                                correct: false,
                                reason: "Катя подскажет, но решение за тимлидом",
                            },
                        ],
                    },
                ],
            },

            // Результаты задания 6
            {
                id: "task6_result_timlid",
                background: "office",
                characters: ["timlid"],
                dialogs: [
                    {
                        speaker: "Максим",
                        text: "Новый стек? Интересно. Давайте обсудим. Что именно хотите изучать? Если это нужно для проектов — поддерживаю. Если для саморазвития — изучайте в свободное время. Хорошо, что спросили.",
                        emotion: "smile",
                        choices: [
                            {
                                text: "Дальше",
                                nextScene: "task7_discounts",
                            },
                        ],
                    },
                ],
           
            },
            {
                id: "task6_result_hr",
                background: "office",
                characters: ["hr"],
                dialogs: [
                    {
                        speaker: "София",
                        text: "Как интересно! Новый язык программирования! Я только за саморазвитие! Но технические вопросы — это к Максиму. Он решит, можно ли это внедрить в работу.",
                        emotion: "upset",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task6_result_timlid",
                            },
                        ],
                    },
                ],
              
            },
            {
                id: "task6_result_sysadmin",
                background: "office",
                characters: ["sysadmin"],
                dialogs: [
                    {
                        speaker: "Лёша",
                        text: "Мне без разницы, что вы изучаете. Главное, чтобы софт устанавливался и работал без проблем. Это к Максиму, пусть он решает.",
                        emotion: "annoyed",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task6_result_timlid",
                            },
                        ],
                    },
                ],
          
            },
            {
                id: "task6_result_seniordev",
                background: "office",
                characters: ["senior_dev"],
                dialogs: [
                    {
                        speaker: "Катя",
                        text: "Новый язык — это отлично! Я могу подсказать, с чего начать, какие ресурсы изучить. По внедрению в рабочие проекты — к Максиму. Хотите, вместе сходим, поддержим идею?",
                        emotion: "disappointed",
                        choices: [
                            {
                                text: "Пойти к Максиму",
                                nextScene: "task6_result_timlid",
                            },
                        ],
                    },
                ],
             
            },
            // === ЗАДАНИЕ 7: Корпоративные скидки (София) ===
{
    id: "task7_discounts",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Хочешь узнать о корпоративных скидках на спорт и обучение.",
            emotion: "smile",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Кто знает все детали соцпакета?",
            emotion: "thinking",
            choices: [
                { text: "👨‍💼 Максим", nextScene: "task7_result_timlid", character: "timlid", change: -5, correct: false },
                { text: "👩‍💼 София", nextScene: "task7_result_hr", character: "hr", change: 15, correct: true },
                { text: "👨‍🔧 Лёша", nextScene: "task7_result_sysadmin", character: "sysadmin", change: -5, correct: false },
                { text: "👩‍💻 Катя", nextScene: "task7_result_seniordev", character: "senior_dev", change: 0, correct: false }
            ]
        }
    ]
},
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 7 (Скидки) ===
{
    id: "task7_result_hr",
    background: "office",
    characters: ["hr", "nova"],
    dialogs: [
        {
            speaker: "София",
            text: "Ой, правильно! У нас отличный соцпакет. Держи брошюру, там все скидки на спорт, обучение и технику. И печеньку за компанию!",
            emotion: "happy",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Верно! HR отвечает за соцпакет и бонусы. Теперь ты знаешь, куда обращаться за скидками.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task8_vacation" }],
        },
    ],
   
},
{
    id: "task7_result_timlid",
    background: "office",
    characters: ["timlid"],
    dialogs: [
        {
            speaker: "Максим",
            text: "Скидки? Это не ко мне. Обратись к Софии, она отвечает за соцпакет.",
            emotion: "normal",
            choices: [{ text: "Пойти к Софии", nextScene: "task7_result_hr" }],
        },
    ],
   
},
{
    id: "task7_result_sysadmin",
    background: "office",
    characters: ["sysadmin"],
    dialogs: [
        {
            speaker: "Лёша",
            text: "Скидки? Я вообще-то за железо отвечаю. Это к HR, к Софии.",
            emotion: "annoyed",
            choices: [{ text: "Пойти к Софии", nextScene: "task7_result_hr" }],
        },
    ],
   
},
{
    id: "task7_result_seniordev",
    background: "office",
    characters: ["senior_dev"],
    dialogs: [
        {
            speaker: "Катя",
            text: "Скидки? Я в этом не разбираюсь. Думаю, это к Софии, она HR.",
            emotion: "normal",
            choices: [{ text: "Пойти к Софии", nextScene: "task7_result_hr" }],
        },
    ],
   
},

// === ЗАДАНИЕ 8: Отпуск (София) ===
{
    id: "task8_vacation",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Планируешь отпуск на две недели летом.",
            emotion: "normal",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Кто занимается оформлением отпуска?",
            emotion: "thinking",
            choices: [
                { text: "👨‍💼 Максим", nextScene: "task8_result_timlid", character: "timlid", change: 5, correct: false },
                { text: "👩‍💼 София", nextScene: "task8_result_hr", character: "hr", change: 10, correct: true },
                { text: "👨‍🔧 Лёша", nextScene: "task8_result_sysadmin", character: "sysadmin", change: -5, correct: false },
                { text: "👩‍💻 Катя", nextScene: "task8_result_seniordev", character: "senior_dev", change: 0, correct: false }
            ]
        }
    ]
},
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 8 (Отпуск) ===
{
    id: "task8_result_hr",
    background: "office",
    characters: ["hr", "nova"],
    dialogs: [
        {
            speaker: "София",
            text: "Правильно! Отпуск оформляю я. Приноси заявление, и через пару дней всё будет готово. Не забудь согласовать даты с Максимом!",
            emotion: "smile",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Верно! HR оформляет отпуск, но даты нужно согласовать с тимлидом. Молодец!",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task9_kpi" }],
        },
    ],
    
},
{
    id: "task8_result_timlid",
    background: "office",
    characters: ["timlid"],
    dialogs: [
        {
            speaker: "Максим",
            text: "Отпуск? Даты согласуй со мной, а документы оформляет София. Иди к ней.",
            emotion: "normal",
            choices: [{ text: "Пойти к Софии", nextScene: "task8_result_hr" }],
        },
    ],
    
},
{
    id: "task8_result_sysadmin",
    background: "office",
    characters: ["sysadmin"],
    dialogs: [
        {
            speaker: "Лёша",
            text: "Отпуск? Я тут при чём? Иди к Софии или к Максиму.",
            emotion: "annoyed",
            choices: [{ text: "Пойти к Софии", nextScene: "task8_result_hr" }],
        },
    ],
   
},
{
    id: "task8_result_seniordev",
    background: "office",
    characters: ["senior_dev"],
    dialogs: [
        {
            speaker: "Катя",
            text: "Отпуск? Я могу подменить тебя, но оформлением занимается София.",
            emotion: "normal",
            choices: [{ text: "Пойти к Софии", nextScene: "task8_result_hr" }],
        },
    ],
   
},

// === ЗАДАНИЕ 9: Премия и KPI (Максим) ===
{
    id: "task9_kpi",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Хочешь узнать, как начисляется премия и что такое KPI.",
            emotion: "thinking",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Кто разбирается в этих вопросах?",
            emotion: "thinking",
            choices: [
                { text: "👨‍💼 Максим", nextScene: "task9_result_timlid", character: "timlid", change: 15, correct: true },
                { text: "👩‍💼 София", nextScene: "task9_result_hr", character: "hr", change: 5, correct: false },
                { text: "👨‍🔧 Лёша", nextScene: "task9_result_sysadmin", character: "sysadmin", change: -5, correct: false },
                { text: "👩‍💻 Катя", nextScene: "task9_result_seniordev", character: "senior_dev", change: 5, correct: false }
            ]
        }
    ]
},
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 9 (KPI и премия) ===
{
    id: "task9_result_timlid",
    background: "office",
    characters: ["timlid", "nova"],
    dialogs: [
        {
            speaker: "Максим",
            text: "Верно. KPI и премия — ко мне. Расскажу подробнее на планерке. А пока — работай, и всё будет хорошо.",
            emotion: "smile",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Правильно! Тимлид отвечает за KPI и оценку эффективности. Хороший вопрос!",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "task10_refactor" }],
        },
    ],
    
},
{
    id: "task9_result_hr",
    background: "office",
    characters: ["hr"],
    dialogs: [
        {
            speaker: "София",
            text: "KPI? Я частично в курсе, но это больше к Максиму. Он отвечает за показатели команды.",
            emotion: "upset",
            choices: [{ text: "Пойти к Максиму", nextScene: "task9_result_timlid" }],
        },
    ],
 
},
{
    id: "task9_result_sysadmin",
    background: "office",
    characters: ["sysadmin"],
    dialogs: [
        {
            speaker: "Лёша",
            text: "KPI? Мне всё равно. Это к тимлиду.",
            emotion: "annoyed",
            choices: [{ text: "Пойти к Максиму", nextScene: "task9_result_timlid" }],
        },
    ],
    
},
{
    id: "task9_result_seniordev",
    background: "office",
    characters: ["senior_dev"],
    dialogs: [
        {
            speaker: "Катя",
            text: "KPI? Я могу подсказать, но официально этим занимается Максим.",
            emotion: "normal",
            choices: [{ text: "Пойти к Максиму", nextScene: "task9_result_timlid" }],
        },
    ],
    
},

// === ЗАДАНИЕ 10: Рефакторинг кода (Катя) ===
{
    id: "task10_refactor",
    background: "office",
    characters: ["nova"],
    dialogs: [
        {
            speaker: "Nova",
            text: "Нашёл участок кода, который явно требует рефакторинга.",
            emotion: "normal",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Кто поможет советом?",
            emotion: "thinking",
            choices: [
                { text: "👨‍💼 Максим", nextScene: "task10_result_timlid", character: "timlid", change: 5, correct: false },
                { text: "👩‍💼 София", nextScene: "task10_result_hr", character: "hr", change: -10, correct: false },
                { text: "👨‍🔧 Лёша", nextScene: "task10_result_sysadmin", character: "sysadmin", change: -5, correct: false },
                { text: "👩‍💻 Катя", nextScene: "task10_result_seniordev", character: "senior_dev", change: 15, correct: true }
            ]
        }
    ]
},
// === РЕЗУЛЬТАТЫ ЗАДАНИЯ 10 (Рефакторинг) ===
{
    id: "task10_result_seniordev",
    background: "office",
    characters: ["senior_dev", "nova"],
    dialogs: [
        {
            speaker: "Катя",
            text: "Рефакторинг — это ко мне. Показывай код, разберёмся вместе. Главное — не бойся менять то, что можно улучшить.",
            emotion: "smile",
            choices: null,
        },
        {
            speaker: "Nova",
            text: "Отлично! Катя — лучший наставник по коду. Вместе вы точно найдёте решение.",
            emotion: "smile",
            choices: [{ text: "Дальше", nextScene: "final_results" }],
        },
    ],
    
},
{
    id: "task10_result_timlid",
    background: "office",
    characters: ["timlid"],
    dialogs: [
        {
            speaker: "Максим",
            text: "Рефакторинг? Я могу помочь, но Катя в этом лучше. Она старший разработчик.",
            emotion: "normal",
            choices: [{ text: "Пойти к Кате", nextScene: "task10_result_seniordev" }],
        },
    ],
   
},
{
    id: "task10_result_hr",
    background: "office",
    characters: ["hr"],
    dialogs: [
        {
            speaker: "София",
            text: "Код? Я в этом не разбираюсь. Это к Кате или Максиму.",
            emotion: "upset",
            choices: [{ text: "Пойти к Кате", nextScene: "task10_result_seniordev" }],
        },
    ],
   
},
{
    id: "task10_result_sysadmin",
    background: "office",
    characters: ["sysadmin"],
    dialogs: [
        {
            speaker: "Лёша",
            text: "Код? Я за железо отвечаю. Иди к Кате, она шарит.",
            emotion: "annoyed",
            choices: [{ text: "Пойти к Кате", nextScene: "task10_result_seniordev" }],
        },
    ],
    
},

            // === ФИНАЛ: Итоги отношений ===
            {
                id: "final_results",
                background: "office",
                characters: [],
                singleCharacterMode: true,
                dialogs: [
                    {
                        speaker: "Nova",
                        text: "Поздравляю! Вы прошли все испытания. Посмотрим, как к вам относятся наши специалисты:",
                        emotion: "laugh",
                        showCharacter: "nova",
                        choices: null,
                    },
                    {
                        speaker: "Максим",
                        text: this.getFinalRelationPhrase("timlid"),
                        emotion: this.getFinalEmotion("timlid"),
                        showCharacter: "timlid",
                        choices: null,
                    },
                    {
                        speaker: "София",
                        text: this.getFinalRelationPhrase("hr"),
                        emotion: this.getFinalEmotion("hr"),
                        showCharacter: "hr",
                        choices: null,
                    },
                    {
                        speaker: "Лёша",
                        text: this.getFinalRelationPhrase("sysadmin"),
                        emotion: this.getFinalEmotion("sysadmin"),
                        showCharacter: "sysadmin",
                        choices: null,
                    },
                    {
                        speaker: "Катя",
                        text: this.getFinalRelationPhrase("senior_dev"),
                        emotion: this.getFinalEmotion("senior_dev"),
                        showCharacter: "senior_dev",
                        choices: null,
                    },
                    {
                        speaker: "Nova",
                        text: this.getFinalResults.bind(this),
                        emotion: "smile",
                        showCharacter: "nova",
                        choices: [
                            // {
                            //     text: "🎉 Завершить блок",
                            //     nextScene: "back_to_menu",
                            //     emotion: "smile",
                            // },
                            {
                                text: '💾 Сохранить и продолжить',
                                nextScene: 'continue_to_next',
                                emotion: 'smile'
                            },
                            {
                                text: "🔄 Пройти заново",
                                nextScene: "intro",
                                emotion: "thinking",
                            },
                        ],
                    },
                    {
                        speaker: "Nova",
                        text: this.getFinalResults.bind(this),
                        emotion: "smile",
                        showCharacter: "nova",
                        choices: [
                            {
                                text: "💾 Сохранить прогресс и продолжить",
                                nextScene: "continue_to_next",
                                emotion: "smile",
                            },
                            {
                                text: "🔄 Пройти заново",
                                nextScene: "intro",
                                emotion: "thinking",
                            },
                        ],
                    },
                ],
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
        this.saveProgress();
        localStorage.setItem("neocode_block1_completed", "true");
        
        document.body.style.transition = "opacity 0.5s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = "between-blocks.html";
        }, 500);
        return;
    }

    if (sceneId === "back_to_menu") {
        this.saveProgress();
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
    
    // Если мы загружаем сцену не по индексу диалога из сохранения,
    // проверяем, не передан ли индекс в параметрах
    // (этот параметр можно добавить при вызове)

    this.elements.dialogText.style.transition = "opacity 0.2s ease";
    this.elements.dialogText.style.opacity = "0";

    setTimeout(() => {
        this.elements.dialogText.innerHTML = "";
        this.elements.dialogText.style.minHeight = "";

        this.updateBackground(scene.background);

        if (scene.singleCharacterMode) {
            this.hideAllCharacters();
        } else {
            this.updateCharacters(scene.characters);
        }

        setTimeout(() => {
            this.elements.dialogText.style.opacity = "1";
            this.showCurrentDialog();
            this.loadingScene = false;
            
            // ===== ВАЖНО: Сохраняем после загрузки сцены =====
            this.saveProgress();
        }, 300);
    }, 200);
}
showCurrentDialog() {
    // Очищаем старый таймаут, если есть
    if (this.dialogTimeout) {
        clearTimeout(this.dialogTimeout);
        this.dialogTimeout = null;
    }

    // Получаем сцену
    const scene = this.story[this.currentSceneIndex];
    
    // Проверяем, что сцена и диалог существуют
    if (!scene || !scene.dialogs) {
        console.error(`❌ Сцена ${this.currentSceneId} не найдена или не содержит диалогов`);
        this.loadSceneById("intro");
        return;
    }
    
    // Проверяем, что индекс диалога валидный
    if (this.currentDialogIndex >= scene.dialogs.length) {
        console.warn(`⚠️ Диалог ${this.currentDialogIndex} не найден, берём последний`);
        this.currentDialogIndex = scene.dialogs.length - 1;
    }

    const dialog = scene.dialogs[this.currentDialogIndex];
    if (!dialog) {
        console.error(`❌ Диалог ${this.currentDialogIndex} не найден в сцене ${this.currentSceneId}`);
        // Пытаемся найти первый доступный диалог
        if (scene.dialogs.length > 0) {
            this.currentDialogIndex = 0;
            this.showCurrentDialog(); // Рекурсивный вызов
        } else {
            this.loadSceneById("intro");
        }
        return;
    }

    // Останавливаем текущую анимацию печати
    this.stopCurrentAnimation();
    
    // Устанавливаем имя говорящего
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
        this.elements.speakerName.style.color = colors[dialog.speaker] || "#ffffff";
    }

    // Показываем персонажа с нужной эмоцией
    if (dialog.showCharacter !== undefined) {
        if (dialog.showCharacter) {
            this.showSingleCharacter(dialog.showCharacter, dialog.emotion);
        } else {
            this.hideAllCharacters();
        }
    }

    // Меняем эмоцию для уже существующего персонажа
    if (dialog.emotion) {
        const speakerId = this.getCharacterIdByName(dialog.speaker);
        if (speakerId) {
            this.changeCharacterEmotion(speakerId, dialog.emotion);
        }
    }

    // Добавляем в историю
    this.addToHistory(dialog.speaker, dialog.text);

    // Получаем текст (может быть функцией)
    let text = dialog.text;
    if (typeof text === "function") {
        text = text.call(this);
    }

    // Если есть выборы — показываем их
    if (dialog.choices && dialog.choices.length > 0) {
        this.waitingForChoice = true;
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
            this.waitingForChoice = false;
            this.dialogTimeout = null;
        }, 300);
    } else {
        // Иначе печатаем текст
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
        this.isTransitioning = false;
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
fullReset() {
    console.log("🔄 Полный сброс игры...");
    
    // 1. Сбрасываем отношения
    Object.keys(this.relations).forEach((key) => {
        this.relations[key].value = 0;
    });

    // 2. Сбрасываем статистику
    this.stats = { correct: 0, total: 0, hints: 0 };

    // 3. Сбрасываем историю диалогов
    this.dialogHistory = [];

    // 4. Удаляем сохранение из localStorage
    localStorage.removeItem("neocode_save");
    localStorage.removeItem("neocode_block1_completed");

    // 5. Сбрасываем позицию в сюжете
    this.currentSceneId = "intro";
    this.currentSceneIndex = 0;
    this.currentDialogIndex = 0;

    // 6. Обновляем панель отношений
    this.updateRelationsDisplay();

    // 7. Очищаем журнал
    if (this.elements.logContent) {
        this.elements.logContent.innerHTML = "";
    }

    // 8. Показываем уведомление
    this.showResetNotification();

    // 9. Загружаем intro
    setTimeout(() => {
        this.loadSceneById("intro");
    }, 300);
}

showResetNotification() {
    const notification = document.createElement("div");
    notification.textContent = "🔄 Прогресс сброшен! Начинаем заново.";
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: #00ff88;
        padding: 20px 40px;
        border-radius: 15px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 99999;
        border: 2px solid #00ff88;
        animation: fadeOut 2s ease forwards;
        text-align: center;
        box-shadow: 0 0 50px rgba(0, 255, 136, 0.3);
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) notification.remove();
    }, 2000);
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
