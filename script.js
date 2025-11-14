// Данные для навигации
const navData = [{
        name: "Компания",
        link: "#",
        submenu: [
            { name: "О компании", link: "#" },
            { name: "Цели и стратегия", link: "#" },
            { name: "История", link: "#" },
            { name: "Команда", link: "#" },
            { name: "Партнеры", link: "#" }
        ]
    },
    {
        name: "Продукты",
        link: "#",
        submenu: [
            { name: "Все продукты", link: "#" },
            { name: "Технологии", link: "#" },
            { name: "Решения", link: "#" },
            { name: "Услуги", link: "#" },
            { name: "Поддержка", link: "#" }
        ]
    },
    {
        name: "Карьера",
        link: "#",
        submenu: [
            { name: "Вакансии", link: "#" },
            { name: "Стажировки", link: "#" },
            { name: "Культура", link: "#" },
            { name: "Бенефиты", link: "#" }
        ]
    },
    {
        name: "Медиа",
        link: "#",
        submenu: [
            { name: "Блог", link: "#" },
            { name: "Новости", link: "#" },
            { name: "Видео", link: "#" },
            { name: "События", link: "#" },
            { name: "Пресс-кит", link: "#" }
        ]
    },
    {
        name: "Контакты",
        link: "#",
        submenu: [
            { name: "Офисы", link: "#" },
            { name: "Реквизиты", link: "#" },
            { name: "Форма обратной связи", link: "#" },
            { name: "Для СМИ", link: "#" }
        ]
    }
];

// Данные для карточек блога
const blogData = [{
        id: 1,
        title: "Искусственный интеллект в современном бизнесе",
        description: "Как ИИ меняет подход к ведению бизнеса и какие возможности открывает для компаний разных масштабов.",
        date: "15 мая 2024",
        source: "dzen.ru",
        link: "#",
        isLarge: true
    },
    {
        id: 2,
        title: "Веб-разработка в 2024 году: тренды и технологии",
        description: "Обзор современных технологий и подходов в веб-разработке.",
        date: "12 мая 2024",
        source: "dzen.ru",
        image: "./assets/img/girl.png",
        link: "#",
        isLarge: false
    },
    {
        id: 3,
        title: "Дизайн интерфейсов: от идеи к реализации",
        description: "Процесс создания пользовательских интерфейсов от концепции до готового продукта.",
        date: "10 мая 2024",
        source: "vk.ru",
        image: "./assets/img/girl.png",
        link: "#",
        isLarge: false
    }
];

// Данные для карточек новостей
const newsData = [{
        id: 1,
        title: "Жизнь в мире тишины: Проблемы и вызовы слабослышащих людей",
        description: "Наша компания представляет инновационное решение, которое изменит подход к ведению бизнеса.",
        date: "20 мая 2024",
        source: "Company News",
        link: "#",
        isLarge: true
    },
    {
        id: 2,
        title: "Жизнь в мире тишины: Проблемы и вызовы слабослышащих людей",
        description: "Заключено стратегическое партнерство для развития экосистемы цифровых решений.",
        date: "18 мая 2024",
        source: "Business News",
        image: "./assets/img/girl.png",
        link: "#",
        isLarge: false
    },
    {
        id: 3,
        title: "Жизнь в мире тишины: Проблемы и вызовы слабослышащих людей",
        description: "Представляем обновленную платформу с расширенным функционалом для разработчиков.",
        date: "16 мая 2024",
        source: "Tech News",
        image: "./assets/img/girl.png",
        link: "#",
        isLarge: false
    }
];


// Функция для создания навигации
// Функция для создания навигации
function createNavigation() {
    const navList = document.getElementById('navList');
    const mobileNavList = document.getElementById('mobileNavList');

    // Десктопная навигация (без изменений)
    if (navList) {
        navList.innerHTML = '';
        navData.forEach(item => {
            const li = document.createElement('li');
            li.className = 'nav-item';
            li.innerHTML = `<a href="${item.link}" class="nav-link">${item.name}</a>`;
            navList.appendChild(li);
        });
    }

    // Мобильная навигация с аккордеонами
    if (mobileNavList) {
        mobileNavList.innerHTML = '';

        // Добавляем пункты меню с аккордеонами
        navData.forEach(item => {
                    const li = document.createElement('li');
                    li.className = 'mobile-nav-item mobile-nav-item--has-children';

                    if (item.submenu && item.submenu.length > 0) {
                        // Пункт с подменю (аккордеон)
                        li.innerHTML = `
                    <button class="mobile-nav-accordion">
                        <span>${item.name}</span>
                        <span class="accordion-arrow">›</span>
                    </button>
                    <ul class="mobile-nav-submenu">
                        ${item.submenu.map(subItem => 
                            `<li><a href="${subItem.link}" class="mobile-nav-sublink">${subItem.name}</a></li>`
                        ).join('')}
                    </ul>
                `;
            } else {
                // Простой пункт без подменю
                li.innerHTML = `<a href="${item.link}" class="mobile-nav-link">${item.name}</a>`;
                li.classList.remove('mobile-nav-item--has-children');
            }
            
            mobileNavList.appendChild(li);
        });
        
        // Добавляем копирайт в мобильное меню
        const copyrightItem = document.createElement('li');
        copyrightItem.className = 'mobile-nav-copyright';
        copyrightItem.innerHTML = `<span>© 2024 GlassGo</span>`;
        mobileNavList.appendChild(copyrightItem);
    }
}

// Функция для создания карточки блога
function createBlogCard(blog) {
    const card = document.createElement('article');
    card.className = `blog-card ${blog.isLarge ? 'blog-card--large' : ''}`;
    
    if (blog.isLarge) {
        // Для большой карточки - особый layout
        card.innerHTML = `
            <div class="blog-card-image">
                <img src="${blog.image}" alt="${blog.title}" loading="lazy">
            </div>
            <div class="blog-card-content">
                <div class="blog-card-meta blog-card-meta--large">
                    <a class="blog-card-source blog-card-source--large">${blog.source}</a>
                    <span class="blog-card-date blog-card-date--large">${blog.date}</span>
                </div>
                <h3 class="blog-card-title blog-card-title--large">${blog.title}</h3>
                <p class="blog-card-text blog-card-text--large">${blog.description}</p>
            </div>
        `;
    } else {
        // Для обычных карточек - стандартный layout
        card.innerHTML = `
            <div class="blog-card-image">
                <img src="${blog.image}" alt="${blog.title}" loading="lazy">
            </div>
            <div class="blog-card-content">
                <div class="blog-card-meta">
                    <span class="blog-card-date">${blog.date}</span>
                    <a class="blog-card-source">${blog.source}</a>
                </div>
                <h3 class="blog-card-title">${blog.title}</h3>
                <p class="blog-card-text">${blog.description}</p>
            </div>
        `;
    }
    
    // Добавляем обработчик клика для перехода по ссылке
    card.addEventListener('click', () => {
        window.location.href = blog.link;
    });
    
    return card;
}

// Функция для создания карточки новостей
function createNewsCard(news) {
    const card = document.createElement('article');
    card.className = `news-card ${news.isLarge ? 'news-card--large' : ''}`;

    card.innerHTML = `
        ${!news.isDark ? `
            <div class="news-card-image">
                <img src="${news.image}" alt="${news.title}" loading="lazy">
            </div>
        ` : ''}
        <div class="news-card-content">
            <div class="news-card-meta">
                <span class="news-card-date">${news.date}</span>
                <a class="news-card-source">${news.source}</a>
            </div>
            <h3 class="news-card-title">${news.title}</h3>
            <p class="news-card-text">${news.description}</p>
        </div>
    `;
    
    // Добавляем обработчик клика для перехода по ссылке
    card.addEventListener('click', () => {
        window.location.href = news.link;
    });
    
    return card;
}

// Функция для рендеринга карточек блога
function renderBlogCards() {
    const blogGrid = document.getElementById('blogGrid');
    
    if (!blogGrid) return;
    
    // Очищаем контейнер
    blogGrid.innerHTML = '';
    
    // Рендерим карточки
    blogData.forEach(blog => {
        const card = createBlogCard(blog);
        blogGrid.appendChild(card);
    });
}

// Функция для рендеринга карточек новостей
function renderNewsCards() {
    const newsGrid = document.getElementById('newsGrid');
    
    if (!newsGrid) return;
    
    // Очищаем контейнер
    newsGrid.innerHTML = '';
    
    // Рендерим карточки
    newsData.forEach(news => {
        const card = createNewsCard(news);
        newsGrid.appendChild(card);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }
}

// Mobile Menu Accordion
// Mobile Menu Accordion
function initMobileAccordion() {
    const accordionButtons = document.querySelectorAll('.mobile-nav-accordion');

    accordionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const parentItem = button.parentElement;
            const isActive = parentItem.classList.contains('active');
            
            // Закрываем все остальные аккордеоны
            document.querySelectorAll('.mobile-nav-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Открываем/закрываем текущий аккордеон
            if (!isActive) {
                parentItem.classList.add('active');
            }
        });
    });
}

// Footer Accordion for Mobile
function initFooterAccordion() {
    if (window.innerWidth <= 768) {
        const footerColumns = document.querySelectorAll('.footer-column');
        
        footerColumns.forEach(column => {
            const title = column.querySelector('.footer-column-title');
            
            if (title) {
                title.addEventListener('click', () => {
                    column.classList.toggle('active');
                });
            }
        });
    }
}

// Close mobile menu when clicking outside
function initOutsideClick() {
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    document.addEventListener('click', (e) => {
        if (burger && mobileMenu && !burger.contains(e.target) && !mobileMenu.contains(e.target)) {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    });
}

// Handle window resize
function initResizeHandler() {
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            // Close mobile menu on desktop
            const burger = document.getElementById('burger');
            const mobileMenu = document.getElementById('mobileMenu');
            
            if (burger) burger.classList.remove('active');
            if (mobileMenu) mobileMenu.classList.remove('active');
            
            // Reset footer accordion on desktop
            const footerColumns = document.querySelectorAll('.footer-column');
            footerColumns.forEach(column => {
                column.classList.remove('active');
            });
        } else {
            initFooterAccordion();
        }
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    createNavigation();
    renderBlogCards();
    renderNewsCards();
    initMobileMenu();
    initMobileAccordion();
    initFooterAccordion();
    initOutsideClick();
    initResizeHandler();
    initSmoothScroll();
});

// Добавляем функцию для обновления данных (можно использовать для динамического обновления)
function updateBlogData(newData) {
    blogData.push(...newData);
    renderBlogCards();
}

function updateNewsData(newData) {
    newsData.push(...newData);
    renderNewsCards();
}

// Экспортируем функции для использования в консоли (если нужно)
window.MediaApp = {
    updateBlogData,
    updateNewsData,
    blogData,
    newsData
};