document.addEventListener('DOMContentLoaded', () => {
    const heroContainer = document.querySelector('.hero-container');
    const thumbnails = document.querySelectorAll('.thumbnails img');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    
    // !!! ВАЖНО !!!
    // Замените эти пути на ваши реальные пути к изображениям. 
    // Порядок должен соответствовать порядку миниатюр в HTML.
    const imagePaths = [
        'https://img.ixbt.site/live/topics/preview/00/12/31/69/5cf5da1bca.png  ', // Текущий активный фон
        'https://i.pinimg.com/736x/60/b7/50/60b750ea8e2a2cc57f8c8dad87d61d29.jpg',
        'https://99px.ru/sstorage/53/2011/07/mid_17866_1633.jpg',
        'https://99px.ru/sstorage/53/2016/03/tmb_160847_3150.jpg',
        'https://tehnoomsk.ru/wp-content/uploads/2023/02/PV-180-4-1024x641.jpg',
        'https://s1.1zoom.ru/b5338/418/Sailing_Sea_Sunrises_and_sunsets_Ships_Red_527234_1920x1080.jpg'
    ];

    let currentIndex = 0; // Начинаем с первого изображения

    /**
     * Функция для обновления фонового изображения и активной миниатюры
     * @param {number} index - Индекс нового активного изображения
     */
    function updateImage(index) {
        // Убедимся, что индекс находится в пределах массива
        if (index < 0) {
            index = imagePaths.length - 1; // Переход с начала в конец
        } else if (index >= imagePaths.length) {
            index = 0; // Переход с конца в начало
        }

        currentIndex = index;

        // 1. Обновление фонового изображения
        const newPath = imagePaths[currentIndex];
        
        // Обновляем CSS-свойство background-image для контейнера
        // Сохраняем градиент-оверлей, который мы добавили в CSS
        heroContainer.style.backgroundImage = `
            linear-gradient(to right, rgba(0, 0, 0, 0.5) 35%, rgba(0, 0, 0, 0) 65%), 
            url('${newPath}')
        `;

        // 2. Обновление активного класса миниатюры
        thumbnails.forEach((img, i) => {
            img.classList.remove('active');
            if (i === currentIndex) {
                img.classList.add('active');
            }
        });
        
        // (Опционально) Прокрутка миниатюр, чтобы активное изображение было видно
        thumbnails[currentIndex].scrollIntoView({ 
            behavior: 'smooth', 
            inline: 'center' 
        });
    }

    // Обработчики кликов на миниатюры
    thumbnails.forEach((img, index) => {
        img.addEventListener('click', () => {
            updateImage(index);
        });
    });

    // Обработчики кликов на стрелки
    leftArrow.addEventListener('click', () => {
        updateImage(currentIndex - 1);
    });

    rightArrow.addEventListener('click', () => {
        updateImage(currentIndex + 1);
    });

    // Устанавливаем начальное изображение при загрузке
    // updateImage(0); // Вызовите, если не уверены, что фон установлен через CSS

});
// script.js (Минимальный код для перенаправления)

document.addEventListener('DOMContentLoaded', () => {
    const exploreButton = document.getElementById('explore-button');

    // Проверяем, что кнопка существует, прежде чем добавлять слушателя
    if (exploreButton) {
        exploreButton.addEventListener('click', () => {
            // Используем window.location.href для перехода на другую страницу
            window.location.href = 'about.html';
        });
    }
});