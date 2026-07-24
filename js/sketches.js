// sketches.js

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 Загрузка страницы эскизов');

    // Список скетчей персонажей
    const sketches = [
        { id: 1, name: "Nova", role: "Цифровой проводник", image: "assets/sketches/nova-sketch.webp", description: "Энергичная, дружелюбная и слегка ироничная девушка с голографическими элементами" },
        { id: 2, name: "Nova", role: "Цифровой проводник", image: "assets/sketches/nova-sketch1.webp", description: "Самая первая верия" },
        { id: 3, name: "Максим", role: "Тимлид", image: "assets/sketches/maxim-sketch.webp", description: "Ответственный, прямолинейный, справедливый. Собранный, всегда в рубашке с закатанными рукавами" },
        { id: 4, name: "София", role: "HR-специалист", image: "assets/sketches/sofia-sketch.webp", description: "Эмпатичная, тёплая, заботливая. Предпочитает уютную одежду, часто с чашкой чая" },
        { id: 5, name: "София", role: "HR-специалист", image: "assets/sketches/sofia-sketch1.webp", description: "Изначально образ появмлся на бумаге" },
        { id: 6, name: "Лёша", role: "Системный администратор", image: "assets/sketches/lesha-sketch.webp", description: "Технический гений, немного ворчливый. Носит худи с капюшоном, в руках вечная кружка кофе" },
        { id: 7, name: "Катя", role: "Старший разработчик", image: "assets/sketches/katya-sketch.webp", description: "Профессионал высокого уровня, терпеливая, но требовательная. Строга ради роста нового сотрудника" },
        { id: 8, name: "Катя", role: "Старший разработчик", image: "assets/sketches/katya-sketch1.webp", description: "Изначально девушка должна была быть в теплом свитере, с потрёпанным пучком на голове" }
    ];

    // Данные о бонусных артах
    const bonusArts = [
        {
            id: "tech",
            title: "Путь технаря",
            description: "Ты стала ведущим разработчиком. Катя гордится тобой. Вместе вы меняете мир кода.",
            image: "assets/sketches/bonus/tech-ending.webp",
            mentor: "Катя",
            pathKey: "💻 Путь технаря (с Катей)"
        },
        {
            id: "manager",
            title: "Путь менеджера",
            description: "Ты заняла место тимлида. Максим говорит: 'Я знал, что ты справишься'.",
            image: "assets/sketches/bonus/manager-ending.webp",
            mentor: "Максим",
            pathKey: "📋 Путь менеджера (с Максимом)"
        },
        {
            id: "entrepreneur",
            title: "Путь предпринимателя",
            description: "Твой стартап заметили инвесторы. София помогает с документацией.",
            image: "assets/sketches/bonus/entrepreneur-ending.webp",
            mentor: "София",
            pathKey: "🚀 Путь предпринимателя (с Софией)"
        },
        {
            id: "architect",
            title: "Путь архитектора",
            description: "Ты построила надёжную инфраструктуру. Лёша: 'Ты красавчик. Кофе за мной'.",
            image: "assets/sketches/bonus/architect-ending.webp",
            mentor: "Лёша",
            pathKey: "🔧 Путь архитектора (с Лёшей)"
        }
    ];

    let unlockedPathKey = null;

    // Загружаем выбранный путь из сохранения
    function loadUnlockedPath() {
        const saved = localStorage.getItem('neocode_save');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                if (data.careerPath) {
                    unlockedPathKey = data.careerPath.path;
                    console.log('🎮 Открыт путь:', unlockedPathKey);
                }
            } catch(e) {
                console.error('Ошибка загрузки пути:', e);
            }
        }
    }

    // Рендерим скетчи
    function renderSketches() {
        const gallery = document.getElementById('sketches-gallery');
        if (!gallery) return;
        
        gallery.innerHTML = '';
        
        sketches.forEach(sketch => {
            const card = document.createElement('div');
            card.className = 'sketch-card';
            card.setAttribute('data-sketch', JSON.stringify(sketch));
            card.innerHTML = `
                <div class="sketch-preview">
                    <img src="${sketch.image}" alt="${sketch.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 200\'%3E%3Crect width=\'200\' height=\'200\' fill=\'%23333\'/%3E%3Ctext x=\'100\' y=\'110\' text-anchor=\'middle\' fill=\'%23666\' font-size=\'40\'%3E🎨%3C/text%3E%3C/svg%3E'">
                    <div class="zoom-icon">🔍</div>
                </div>
                <div class="sketch-info">
                    <h3>${sketch.name}</h3>
                    <p>${sketch.role}</p>
                </div>
            `;
            card.addEventListener('click', () => {
                openModal({
                    image: sketch.image,
                    name: sketch.name,
                    description: sketch.description
                });
            });
            gallery.appendChild(card);
        });
    }

    // Рендерим бонусную галерею
    function renderBonusGallery() {
        const bonusGrid = document.getElementById('bonus-grid');
        if (!bonusGrid) return;

        bonusGrid.innerHTML = '';
        
        bonusArts.forEach(bonus => {
            const isUnlocked = unlockedPathKey === bonus.pathKey;
            const card = document.createElement('div');
            card.className = `bonus-card ${isUnlocked ? 'unlocked' : 'locked'}`;
            
            if (isUnlocked) {
                card.setAttribute('data-bonus', JSON.stringify(bonus));
                card.addEventListener('click', () => {
                    openModal({
                        image: bonus.image,
                        name: bonus.title,
                        description: `${bonus.description}\n\n👤 Наставник: ${bonus.mentor}`
                    });
                });
            }
            
            card.innerHTML = `
                <div class="bonus-preview">
                    <img src="assets/characters/01.jpeg">
                    ${!isUnlocked ? `
                        <div class="bonus-lock-overlay">
                            <span>🔒</span>
                            <p>Выберите путь ${bonus.mentor} в блоке 4</p>
                        </div>
                    ` : ''}
                </div>
                <div class="bonus-info">
                    <h4>${bonus.title}</h4>
                    <p>${bonus.description.substring(0, 60)}${bonus.description.length > 60 ? '...' : ''}</p>
                    <span class="bonus-badge ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}">
                        ${isUnlocked ? '✓ Открыто' : '🔒 Закрыто'}
                    </span>
                </div>
            `;
            
            bonusGrid.appendChild(card);
        });
    }

    // Модальное окно
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const modalClose = document.getElementById('modal-close');

    function openModal(item) {
        modalImg.src = item.image;
        modalCaption.innerHTML = `${item.name} — ${item.description}`;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    // Инициализация
    loadUnlockedPath();
    renderSketches();
    renderBonusGallery();
});