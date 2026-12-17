// Catálogo da Shannys Beauty and Boutique
// Inclui Roupa Feminina, Roupa Masculina, Calçados, Bolsas, Cabelos e Beleza/Cosmética
const PRODUCTS = [
    // Roupa Feminina
    {
        id: 1,
        name: "Vestido Elegante Midi",
        category: "feminino",
        categoryLabel: "Roupa Feminina",
        price: 3200,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: 2,
        name: "Vestido Longo de Festa (Aluguer)",
        category: "feminino",
        categoryLabel: "Roupa Feminina",
        price: 4500,
        sizes: ["S", "M", "L"],
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: 3,
        name: "Conjunto Feminino Casual",
        category: "feminino",
        categoryLabel: "Roupa Feminina",
        price: 2100,
        sizes: ["S", "M", "L"],
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"
    },
    // Roupa Masculina
    {
        id: 4,
        name: "Fato Executivo Completo",
        category: "masculino",
        categoryLabel: "Roupa Masculina",
        price: 6500,
        sizes: ["48", "50", "52", "54"],
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: 5,
        name: "Blazer Masculino Slim Fit",
        category: "masculino",
        categoryLabel: "Roupa Masculina",
        price: 3800,
        sizes: ["48", "50", "52"],
        image: "https://images.unsplash.com/photo-1555069519-127aadedf1ee?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: 6,
        name: "Camisa Social Masculina",
        category: "masculino",
        categoryLabel: "Roupa Masculina",
        price: 1200,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85"
    },
    // Calçados
    {
        id: 7,
        name: "Sapato Social Masculino em Couro",
        category: "calcados",
        categoryLabel: "Calçados",
        price: 3200,
        sizes: ["39", "40", "41", "42", "43", "44"],
        image: "img/sapato.jpg"
    },
    {
        id: 8,
        name: "Sandália Feminina de Salto",
        category: "calcados",
        categoryLabel: "Calçados",
        price: 1950,
        sizes: ["36", "37", "38", "39", "40"],
        image: "img/sandalia.jpg"
    },
    // Bolsas
    {
        id: 9,
        name: "Bolsa de Couro Premium",
        category: "bolsas",
        categoryLabel: "Bolsas",
        price: 2900,
        sizes: ["Único"],
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: 10,
        name: "Bolsa de Ombro Elegance",
        category: "bolsas",
        categoryLabel: "Bolsas",
        price: 2200,
        sizes: ["Único"],
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85"
    },
    // Cabelos
    {
        id: 11,
        name: "Cabelo Humano Liso Natural",
        category: "cabelos",
        categoryLabel: "Cabelos",
        price: 5800,
        sizes: ["14\"", "16\"", "18\"", "20\"", "22\""],
        image: "img/cabeloliso.jpg"
    },
    {
        id: 12,
        name: "Cabelo Encaracolado Premium",
        category: "cabelos",
        categoryLabel: "Cabelos",
        price: 6200,
        sizes: ["14\"", "16\"", "18\"", "20\""],
        image: "img/cabeloencara.jpg"
    },
    // Beleza e Cosmética
    {
        id: 13,
        name: "Perfume Feminino Eau de Parfum",
        category: "beleza",
        categoryLabel: "Beleza e Cosmética",
        price: 1850,
        sizes: ["50ml", "100ml"],
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: 14,
        name: "Kit de Cosméticos Profissional",
        category: "beleza",
        categoryLabel: "Beleza e Cosmética",
        price: 2400,
        sizes: ["Kit Base", "Kit Completo"],
        image: "img/kit.jpg"
    }
];

const WHATSAPP_NUMBER = "258843753563";
let cart = [];

// DOM
const productGrid = document.getElementById('product-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartCount = document.getElementById('cart-count');
const cartOpenBtn = document.getElementById('cart-open-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartTotalValue = document.getElementById('cart-total-value');
const continueShoppingBtn = document.getElementById('continue-shopping-btn');
const continueShoppingEmpty = document.getElementById('continue-shopping-empty');
const checkoutBtn = document.getElementById('checkout-btn');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutClose = document.getElementById('checkout-close');
const checkoutSummary = document.getElementById('checkout-summary');
const checkoutForm = document.getElementById('checkout-form');
const backToCartBtn = document.getElementById('back-to-cart-btn');

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Lightbox DOM
const lightbox = document.getElementById('image-lightbox');
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function formatMT(value) {
    return value.toLocaleString('pt-PT') + " MT";
}

function renderProducts(categoryFilter = 'all') {
    productGrid.innerHTML = '';

    const filtered = categoryFilter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === categoryFilter);

    filtered.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';

        const sizeOptions = product.sizes
            .map(size => `<option value="${size}">${size}</option>`)
            .join('');

        card.innerHTML = `
            <div class="product-image" data-id="${product.id}" role="button" tabindex="0" aria-label="Ampliar imagem de ${product.name}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button type="button" class="zoom-btn" data-id="${product.id}" aria-label="Ver imagem ampliada de ${product.name}">
                    Ampliar
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryLabel}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatMT(product.price)}</p>
                <div class="size-selector">
                    <label for="size-${product.id}">Tamanho / Opção</label>
                    <select id="size-${product.id}" aria-label="Selecionar tamanho para ${product.name}">
                        ${sizeOptions}
                    </select>
                </div>
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                    Adicionar ao Carrinho
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
            const product = PRODUCTS.find(p => p.id === id);
            const sizeSelect = document.getElementById(`size-${id}`);
            const chosenSize = sizeSelect ? sizeSelect.value : '';
            addToCart(product, chosenSize);
        });
    });

    document.querySelectorAll('.product-image').forEach(imgContainer => {
        imgContainer.addEventListener('click', () => {
            const id = parseInt(imgContainer.getAttribute('data-id'), 10);
            const product = PRODUCTS.find(p => p.id === id);
            openLightbox(product);
        });

        imgContainer.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const id = parseInt(imgContainer.getAttribute('data-id'), 10);
                const product = PRODUCTS.find(p => p.id === id);
                openLightbox(product);
            }
        });
    });

    document.querySelectorAll('.zoom-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
            const product = PRODUCTS.find(p => p.id === id);
            openLightbox(product);
        });
    });
}

function openLightbox(product) {
    if (!product) return;
    lightboxImg.src = product.image;
    lightboxImg.alt = product.name;
    lightboxCaption.textContent = `${product.name} — ${product.categoryLabel} — ${formatMT(product.price)}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
}

function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
}

function addToCart(product, size) {
    const existingItem = cart.find(item => item.product.id === product.id && item.size === size);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, size, quantity: 1 });
    }
    updateCartUI();
    openCartDrawer();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartEmpty.hidden = false;
        cartFooter.hidden = true;
        return;
    }

    cartEmpty.hidden = true;
    cartFooter.hidden = false;

    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';

        itemEl.innerHTML = `
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3 class="cart-item-title">${item.product.name}</h3>
                <p class="cart-item-meta">Opção: ${item.size} | Qtd: ${item.quantity}</p>
                <p class="cart-item-price">${formatMT(subtotal)}</p>
                <button class="cart-item-remove" data-index="${index}" aria-label="Remover ${item.product.name} do carrinho">
                    Remover
                </button>
            </div>
        `;

        cartItemsContainer.appendChild(itemEl);
    });

    cartTotalValue.textContent = formatMT(total);

    cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.getAttribute('data-index'), 10);
            cart.splice(index, 1);
            updateCartUI();
        });
    });
}

function openCartDrawer() {
    cartDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    cartDrawer.hidden = true;
    document.body.style.overflow = '';
}

function openCheckoutModal() {
    if (cart.length === 0) return;

    let total = 0;
    let summaryHTML = '';

    cart.forEach(item => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;
        summaryHTML += `
            <div class="order-summary-item">
                <span>${item.product.name} (${item.size}) x${item.quantity}</span>
                <span>${formatMT(subtotal)}</span>
            </div>
        `;
    });

    summaryHTML += `
        <div class="order-summary-item">
            <span>Total dos Produtos (sem envio)</span>
            <span>${formatMT(total)}</span>
        </div>
    `;

    checkoutSummary.innerHTML = summaryHTML;

    closeCartDrawer();
    checkoutModal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('client-name').focus();
}

function closeCheckoutModal() {
    checkoutModal.hidden = true;
    document.body.style.overflow = '';
}

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const province = document.getElementById('client-province').value;
    const address = document.getElementById('client-address').value.trim();
    const notes = document.getElementById('client-notes').value.trim();

    let total = 0;
    let message = `*Novo Pedido - Shannys Beauty and Boutique*\n\n`;
    message += `*Itens Selecionados:*\n`;

    cart.forEach((item, i) => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;
        message += `${i + 1}. ${item.product.name} | Opção: ${item.size} | Qtd: ${item.quantity} | ${formatMT(subtotal)}\n`;
    });

    message += `\n*Total dos Produtos (sem envio):* ${formatMT(total)}\n\n`;
    message += `*Dados de Envio (Todo o Moçambique):*\n`;
    message += `*Nome:* ${name}\n`;
    message += `*Telefone:* ${phone}\n`;
    message += `*Província:* ${province}\n`;
    message += `*Cidade / Bairro / Referência:* ${address}\n`;

    if (notes) message += `*Observações:* ${notes}\n`;

    message += `\nAguardo confirmação do valor do envio para a minha província.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

cartOpenBtn.addEventListener('click', openCartDrawer);
cartClose.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

continueShoppingBtn.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

continueShoppingEmpty.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

checkoutBtn.addEventListener('click', openCheckoutModal);
checkoutClose.addEventListener('click', closeCheckoutModal);
checkoutOverlay.addEventListener('click', closeCheckoutModal);
backToCartBtn.addEventListener('click', () => {
    closeCheckoutModal();
    openCartDrawer();
});

lightboxOverlay.addEventListener('click', closeLightbox);
lightboxClose.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (!lightbox.hidden) closeLightbox();
        if (!checkoutModal.hidden) closeCheckoutModal();
        if (!cartDrawer.hidden) closeCartDrawer();
    }
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.getAttribute('data-category'));
    });
});

const menuToggle = document.getElementById('menu-toggle');
const primaryNav = document.getElementById('primary-navigation');

menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
});

primaryNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    themeIcon.textContent = isDark ? 'Claro' : 'Escuro';
    themeToggle.setAttribute('aria-label', isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro');
    localStorage.setItem('shannys-theme', isDark ? 'dark' : 'light');
});

const savedTheme = localStorage.getItem('shannys-theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = 'Claro';
}

document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();
updateCartUI();
