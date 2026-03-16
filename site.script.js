// 1. Data Array (30+ Objects)
const foodData = [
    { id: 1, name: "Чизбургер Deluxe", category: "Бургер", price: 1800, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", description: "Шырынды сиыр еті, ірімшік және арнайы соус." },
    { id: 2, name: "Маргарита Пиццасы", category: "Пицца", price: 2500, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500", description: "Классикалық италиялық пицца, балғын моцарелла." },
    { id: 3, name: "Филадельфия Сет", category: "Суши", price: 4200, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500", description: "Лосось, ірімшік және қияр қосылған танымал суши." },
    { id: 4, name: "Шоколадты Фондан", category: "Тәттілер", price: 1200, image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500", description: "Ыстық шоколад толтырылған талғампаз десерт." },
    { id: 5, name: "BBQ Бургер", category: "Бургер", price: 2100, image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500", description: "Қақталған ет және BBQ соусы бар бургер." },
    { id: 6, name: "Пепперони", category: "Пицца", price: 2800, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500", description: "Ащы шұжықтар мен көп ірімшік." },
    { id: 7, name: "Калифорния Ролл", category: "Суши", price: 3500, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500", description: "Краб еті мен тобико уылдырығы." },
    { id: 8, name: "Чизкейк Нью-Йорк", category: "Тәттілер", price: 1500, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500", description: "Нәзік ірімшік қоспасы бар классикалық чизкейк." },
    { id: 9, name: "Тауық Бургер", category: "Бургер", price: 1700, image: "https://images.unsplash.com/photo-1513185158878-8d8c196b7f88?w=500", description: "Қытырлақ тауық еті мен балғын салат." },
    { id: 10, name: "4 Ірімшік Пицца", category: "Пицца", price: 3200, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", description: "Пармезан, Горгонзола, Моцарелла және Эмменталь." },
    { id: 11, name: "Дракон Ролл", category: "Суши", price: 4800, image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500", description: "Унаги және авокадо қосылған премиум ролл." },
    { id: 12, name: "Тирамису", category: "Тәттілер", price: 1800, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500", description: "Кофе және маскарпоне қосылған италиялық десерт." },
    { id: 13, name: "Double Cheese", category: "Бургер", price: 2400, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500", description: "Екі еселенген котлета мен ірімшік." },
    { id: 14, name: "Мексикалық Пицца", category: "Пицца", price: 3000, image: "https://images.unsplash.com/photo-1593504049359-7b7d92c7385f?w=500", description: "Халапеньо және жүгері қосылған ащы пицца." },
    { id: 15, name: "Нигири Сет", category: "Суши", price: 5500, image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500", description: "Түрлі балықтардан жасалған дәстүрлі нигири." },
    { id: 16, name: "Макаронс (5 дана)", category: "Тәттілер", price: 2000, image: "https://images.unsplash.com/photo-1569864358642-9d16197022c3?w=500", description: "Әртүрлі дәмдегі француз тәттілері." },
    { id: 17, name: "Вегетариандық Бургер", category: "Бургер", price: 1900, image: "https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=500", description: "Нұттан жасалған котлета мен көкөністер." },
    { id: 18, name: "Грибная Пицца", category: "Пицца", price: 2600, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500", description: "Шампиньондар мен қарағай майы иісі." },
    { id: 19, name: "Темпура Ролл", category: "Суши", price: 3800, image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500", description: "Ыстық, қытырлақ қуырылған роллдар." },
    { id: 20, name: "Брауни", category: "Тәттілер", price: 1100, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500", description: "Жаңғақ қосылған қою шоколадты кекс." },
    { id: 21, name: "Monster Бургер", category: "Бургер", price: 3500, image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500", description: "Ең үлкен тәбеті барларға арналған алып бургер." },
    { id: 22, name: "Гавай Пиццасы", category: "Пицца", price: 2700, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", description: "Ананас пен ветчинаның ерекше үйлесімі." },
    { id: 23, name: "Якитори", category: "Суши", price: 2900, image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500", description: "Жапон стиліндегі тауық шашлықтары." },
    { id: 24, name: "Медовик", category: "Тәттілер", price: 1300, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500", description: "Бал қосылған дәстүрлі көп қабатты торт." },
    { id: 25, name: "Egg Burger", category: "Бургер", price: 2000, image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500", description: "Қуырылған жұмыртқасы бар таңғы ас бургері." },
    { id: 26, name: "BBQ Chicken Pizza", category: "Пицца", price: 3100, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", description: "Тауық еті және BBQ соусы." },
    { id: 27, name: "Спайси Тунец", category: "Суши", price: 4000, image: "https://images.unsplash.com/photo-1559466273-d95e72debaf8?w=500", description: "Ащы соуспен дайындалған тунец роллы." },
    { id: 28, name: "Эклеры (3 дана)", category: "Тәттілер", price: 1600, image: "https://images.unsplash.com/photo-1603532612711-46c39b56f20a?w=500", description: "Ванильді креммен толтырылған эклерлер." },
    { id: 29, name: "Fish Burger", category: "Бургер", price: 1850, image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500", description: "Ақ балық пен тар-тар соусы." },
    { id: 30, name: "Греция Пиццасы", category: "Пицца", price: 2900, image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?w=500", description: "Зәйтүн, фета ірімшігі және қызанақ." },
];

// 2. Selectors
const foodGrid = document.getElementById('foodGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const toast = document.getElementById('toast');
const cartCountEl = document.getElementById('cartCount');

let cartCount = 0;

// 3. Functions
function displayFoods(items) {
    foodGrid.innerHTML = items.map(food => `
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer" onclick="openFoodModal(${food.id})">
            <div class="relative overflow-hidden h-48">
                <img src="${food.image}" alt="${food.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                <div class="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 px-2 py-1 rounded-lg font-bold text-primary">
                    ${food.price} ₸
                </div>
            </div>
            <div class="p-4">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">${food.category}</div>
                <h3 class="font-bold text-lg mb-2">${food.name}</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">${food.description}</p>
                <button onclick="event.stopPropagation(); addToCart()" class="w-full mt-4 bg-gray-100 dark:bg-gray-700 hover:bg-primary hover:text-white py-2 rounded-xl font-medium transition">
                    Себетке қосу
                </button>
            </div>
        </div>
    `).join('');
}

function filterFoods() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;

    const filtered = foodData.filter(food => {
        const matchesSearch = food.name.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === 'all' || food.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    displayFoods(filtered);
}

function openFoodModal(id) {
    const food = foodData.find(f => f.id === id);
    modalContent.innerHTML = `
        <img src="${food.image}" class="w-full h-64 object-cover">
        <div class="p-6">
            <h2 class="text-2xl font-bold mb-2">${food.name}</h2>
            <span class="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">${food.category}</span>
            <p class="text-gray-600 dark:text-gray-400 mb-6">${food.description}</p>
            <div class="flex items-center justify-between">
                <span class="text-2xl font-bold">${food.price} ₸</span>
                <button onclick="addToCart(); toggleModal()" class="bg-primary text-white px-8 py-3 rounded-2xl font-bold hover:opacity-90 transition">
                    Тапсырыс беру
                </button>
            </div>
        </div>
    `;
    toggleModal();
}

function toggleModal() {
    modal.classList.toggle('hidden');
}

function addToCart() {
    cartCount++;
    cartCountEl.textContent = cartCount;
    showToast();
}

function showToast() {
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 2000);
}

// 4. Event Listeners
searchInput.addEventListener('input', filterFoods);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active', 'bg-primary', 'text-white'));
        btn.classList.add('active', 'bg-primary', 'text-white');
        filterFoods();
    });
});

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
});

closeModal.addEventListener('click', toggleModal);
window.addEventListener('click', (e) => {
    if(e.target === modal) toggleModal();
});

// Initial Render
displayFoods(foodData);