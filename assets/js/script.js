// 1. DOM ELEMENTS SELECTION

// Product display & gallery elements
const imageVisual = document.querySelector('#visual img');
const productTitle = document.querySelector('h1');
const productDescription = document.querySelector('#product-description');
const selectedColorName = document.querySelector('#product-color');
const thumbnailImg0 = document.querySelector('[for="thumbnail-0"] img');
const thumbnailImg1 = document.querySelector('[for="thumbnail-1"] img');
const thumbnailImg2 = document.querySelector('[for="thumbnail-2"] img');

// Mobile menu & backdrop overlay elements
const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
const mobileMenu = document.querySelector('#mobile-menu');
const menuOverlay = document.querySelector('#menu-overlay');
const iconOpen = document.querySelector('#icon-open');
const iconClose = document.querySelector('#icon-close');

// Search drawer elements
const searchBtn = document.querySelector('#search-btn');
const closeSearchBtn = document.querySelector('#close-search-btn');
const searchDrawer = document.querySelector('#search-drawer');
const searchInput = document.querySelector('#search-input');

// Shopping bag drawer & counter elements
const bagBtn = document.querySelector('#bag-btn');
const closeBagBtn = document.querySelector('#close-bag-btn');
const bagDrawer = document.querySelector('#bag-drawer');
const addToBagBtn = document.querySelector('#add-to-bag-btn');
const bagBadge = document.querySelector('#bag-badge');
const emptyBagMsg = document.querySelector('#empty-bag-msg');
const bagItemsList = document.querySelector('#bag-items-list');
const bagFooter = document.querySelector('#bag-footer');
const bagTotal = document.querySelector('#bag-total');

// 2. DATA & APPLICATION STATE

const UNIT_PRICE = 49.00;
let bag = [];
const sizeOptions = ["41 mm", "45 mm"];

// Mapping English display names to local folder names
const colorOptions = [
    { name: "Cypress Green", folder: "verde-cipreste" },
    { name: "Winter Blue", folder: "azul-inverno" },
    { name: "Midnight", folder: "meia-noite" },
    { name: "Stellar", folder: "estelar" },
    { name: "Light Pink", folder: "rosa-claro" }
];

let selectedImage = 1;
let selectedSize = 1;
let selectedColor = 0;

// 3. MOBILE MENU LOGIC

const toggleMobileMenu = () => {
    if (!searchDrawer.classList.contains('invisible')) closeSearch();
    if (!bagDrawer.classList.contains('invisible')) closeBag();

    mobileMenu.classList.toggle('opacity-0');
    mobileMenu.classList.toggle('invisible');
    mobileMenu.classList.toggle('-translate-y-2');

    menuOverlay.classList.toggle('opacity-0');
    menuOverlay.classList.toggle('invisible');

    iconOpen.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');
};

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

// 4. SEARCH DRAWER LOGIC

const openSearch = () => {
    if (!mobileMenu.classList.contains('invisible')) toggleMobileMenu();
    if (!bagDrawer.classList.contains('invisible')) closeBag();

    searchDrawer.classList.remove('opacity-0', 'invisible', '-translate-y-2');
    menuOverlay.classList.remove('opacity-0', 'invisible');
    setTimeout(() => searchInput.focus(), 100);
};

const closeSearch = () => {
    searchDrawer.classList.add('opacity-0', 'invisible', '-translate-y-2');
    menuOverlay.classList.add('opacity-0', 'invisible');
};

searchBtn.addEventListener('click', () => {
    const isClosed = searchDrawer.classList.contains('invisible');
    isClosed ? openSearch() : closeSearch();
});

closeSearchBtn.addEventListener('click', closeSearch);

// 5. SHOPPING BAG LOGIC

const openBag = () => {
    if (!mobileMenu.classList.contains('invisible')) toggleMobileMenu();
    if (!searchDrawer.classList.contains('invisible')) closeSearch();

    bagDrawer.classList.remove('opacity-0', 'invisible', '-translate-y-2');
    menuOverlay.classList.remove('opacity-0', 'invisible');
};

const closeBag = () => {
    bagDrawer.classList.add('opacity-0', 'invisible', '-translate-y-2');
    menuOverlay.classList.add('opacity-0', 'invisible');
};

const renderBag = () => {
    const totalItems = bag.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = totalItems * UNIT_PRICE;

    if (totalItems > 0) {
        bagBadge.textContent = totalItems;
        bagBadge.classList.remove('hidden');
        bagBadge.classList.add('flex');
        emptyBagMsg.classList.add('hidden');
        bagFooter.classList.remove('hidden');
    } else {
        bagBadge.classList.add('hidden');
        bagBadge.classList.remove('flex');
        emptyBagMsg.classList.remove('hidden');
        bagFooter.classList.add('hidden');
    }

    bagTotal.textContent = `$${totalAmount.toFixed(2)}`;

    bagItemsList.innerHTML = bag.map((item, index) => `
        <li class="py-4 flex items-center justify-between gap-4">
            <div class="flex items-center space-x-4">
                <img src="${item.image}" alt="${item.title}" class="w-14 h-14 object-contain rounded-lg bg-zinc-50 p-1" />
                <div>
                    <p class="text-sm font-semibold text-zinc-900">${item.title}</p>
                    <p class="text-xs text-zinc-500">Qty: ${item.quantity} × $${UNIT_PRICE.toFixed(2)}</p>
                </div>
            </div>
            <div class="flex items-center space-x-4">
                <span class="text-sm font-medium text-zinc-900">$${(item.quantity * UNIT_PRICE).toFixed(2)}</span>
                <button type="button" onclick="removeBagItem(${index})" class="text-xs text-blue-600 hover:underline cursor-pointer">
                    Remove
                </button>
            </div>
        </li>
    `).join('');
};

const removeBagItem = (index) => {
    bag.splice(index, 1);
    renderBag();
};

addToBagBtn.addEventListener('click', () => {
    const currentColor = colorOptions[selectedColor];
    const currentSize = sizeOptions[selectedSize];
    const currentTitle = `${currentSize} ${currentColor.name}`;
    const currentImage = `assets/img/opcoes-cores/imagens-${currentColor.folder}/imagem-1.jpeg`;

    const existingItem = bag.find(item => item.title === currentTitle);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        bag.push({
            title: currentTitle,
            image: currentImage,
            quantity: 1
        });
    }

    renderBag();
    openBag();
});

bagBtn.addEventListener('click', () => {
    const isClosed = bagDrawer.classList.contains('invisible');
    isClosed ? openBag() : closeBag();
});

closeBagBtn.addEventListener('click', closeBag);

// 6. GLOBAL CLOSE LISTENERS (OVERLAY CLICK & ESC KEY)

menuOverlay.addEventListener('click', () => {
    if (!mobileMenu.classList.contains('invisible')) toggleMobileMenu();
    if (!searchDrawer.classList.contains('invisible')) closeSearch();
    if (!bagDrawer.classList.contains('invisible')) closeBag();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (!mobileMenu.classList.contains('invisible')) toggleMobileMenu();
        if (!searchDrawer.classList.contains('invisible')) closeSearch();
        if (!bagDrawer.classList.contains('invisible')) closeBag();
    }
});

// 7. PRODUCT CUSTOMIZATION LOGIC

const updateVisual = (event) => {
    const selectedImageOption = event.target.id.split('-')[1];
    selectedImage = selectedImageOption;
    const currentColor = colorOptions[selectedColor];
    imageVisual.src = `assets/img/opcoes-cores/imagens-${currentColor.folder}/imagem-${selectedImage}.jpeg`;
};

document.querySelectorAll('[name="thumbnail"]').forEach(input => {
    input.addEventListener('change', updateVisual);
});

const updateColor = (event) => {
    const selectedColorOption = event.target.id.charAt(0);
    selectedColor = selectedColorOption;
    const currentColor = colorOptions[selectedColor];
    const currentSize = sizeOptions[selectedSize];

    productTitle.textContent = `${currentSize} ${currentColor.name}`;
    productDescription.textContent = `The perfect companion for your Smart Watch, available in a stylish ${currentColor.name}. Compatible with all Smart Watch models.`;
    selectedColorName.textContent = `Color - ${currentColor.name}`;
    imageVisual.src = `assets/img/opcoes-cores/imagens-${currentColor.folder}/imagem-${selectedImage}.jpeg`;
    thumbnailImg0.src = `assets/img/opcoes-cores/imagens-${currentColor.folder}/imagem-0.jpeg`;
    thumbnailImg1.src = `assets/img/opcoes-cores/imagens-${currentColor.folder}/imagem-1.jpeg`;
    thumbnailImg2.src = `assets/img/opcoes-cores/imagens-${currentColor.folder}/imagem-2.jpeg`;
};

document.querySelectorAll('[name="color"]').forEach(input => {
    input.addEventListener('change', updateColor);
});

const updateCaseSize = (event) => {
    const selectedSizeOption = event.target.id.charAt(0);
    selectedSize = selectedSizeOption;
    const currentSize = sizeOptions[selectedSize];
    const currentColor = colorOptions[selectedColor];

    productTitle.textContent = `${currentSize} ${currentColor.name}`;

    if (currentSize === "41 mm") {
        imageVisual.classList.add('small');
    } else {
        imageVisual.classList.remove('small');
    }
};

document.querySelectorAll('[name="case-size"]').forEach(input => {
    input.addEventListener('change', updateCaseSize);
});

// 8. SWIPE (TOUCH) & DRAG (MOUSE) GALLERY NAVIGATION

const visualContainer = document.querySelector('#visual');
let startX = 0;

const changeImageBySwipe = (direction) => {
    const totalImages = 3;
    let nextIndex = Number(selectedImage) + direction;

    if (nextIndex < 0) nextIndex = totalImages - 1;
    if (nextIndex >= totalImages) nextIndex = 0;

    const targetThumbnail = document.querySelector(`#thumbnail-${nextIndex}`);
    if (targetThumbnail) {
        targetThumbnail.checked = true;
        targetThumbnail.dispatchEvent(new Event('change'));
    }
};

visualContainer.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
}, { passive: true });

visualContainer.addEventListener('touchend', (event) => {
    const endX = event.changedTouches[0].clientX;
    const diffX = startX - endX;

    if (Math.abs(diffX) > 40) {
        diffX > 0 ? changeImageBySwipe(1) : changeImageBySwipe(-1);
    }
});

visualContainer.addEventListener('mousedown', (event) => {
    startX = event.clientX;
});

visualContainer.addEventListener('mouseup', (event) => {
    const endX = event.clientX;
    const diffX = startX - endX;

    if (Math.abs(diffX) > 40) {
        diffX > 0 ? changeImageBySwipe(1) : changeImageBySwipe(-1);
    }
});