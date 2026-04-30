const translations = {
    pt: {
        "hero-title": "Nova Coleção 2026",
        "hero-subtitle": "Estilo e conforto para todas as ocasiões.",
        "prod1-name": "Camiseta Casual",
        "prod2-name": "Vestido de Verão",
        "prod3-name": "Calça Jeans Slim",
        "prod4-name": "Jaqueta de Couro",
        "add-to-cart": "Adicionar ao Carrinho",
        "cart-title": "Seu Carrinho",
        "total": "Total",
        "checkout": "Finalizar Compra",
        "footer-rights": "Todos os direitos reservados.",
        "empty-cart": "Seu carrinho está vazio.",
        "added": "Produto adicionado!"
    },
    es: {
        "hero-title": "Nueva Colección 2026",
        "hero-subtitle": "Estilo y comodidad para todas las ocasiones.",
        "prod1-name": "Camiseta Casual",
        "prod2-name": "Vestido de Verano",
        "prod3-name": "Pantalones Jeans Slim",
        "prod4-name": "Chaqueta de Cuero",
        "add-to-cart": "Añadir al carrito",
        "cart-title": "Su Carrito",
        "total": "Total",
        "checkout": "Finalizar Compra",
        "footer-rights": "Todos los derechos reservados.",
        "empty-cart": "Su carrito está vacío.",
        "added": "¡Producto añadido!"
    },
    en: {
        "hero-title": "New Collection 2026",
        "hero-subtitle": "Style and comfort for all occasions.",
        "prod1-name": "Casual T-Shirt",
        "prod2-name": "Summer Dress",
        "prod3-name": "Slim Jeans",
        "prod4-name": "Leather Jacket",
        "add-to-cart": "Add to Cart",
        "cart-title": "Your Cart",
        "total": "Total",
        "checkout": "Checkout",
        "footer-rights": "All rights reserved.",
        "empty-cart": "Your cart is empty.",
        "added": "Product added!"
    }
};

let cart = [];
let currentLang = 'pt';

const themeToggle = document.getElementById('theme-toggle');
const langSelector = document.getElementById('language-selector');
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeModal = document.querySelector('.close');
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');
const cartCountElement = document.getElementById('cart-count');

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    themeToggle.textContent = newTheme === 'light' ? '🌓' : '☀️';
});

langSelector.addEventListener('change', (e) => {
    setLanguage(e.target.value);
});

function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const id = card.getAttribute('data-id');
        const nameKey = card.querySelector('h3').getAttribute('data-i18n');
        const priceText = card.querySelector('.price').textContent;
        const price = parseFloat(priceText.replace('R$ ', '').replace(',', '.'));

        addToCart({ id, nameKey, price });
    });
});

function addToCart(product) {
    cart.push(product);
    updateCartCount();
    alert(translations[currentLang]['added']);
}

function updateCartCount() {
    cartCountElement.textContent = cart.length;
}

function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p>${translations[currentLang]['empty-cart']}</p>`;
    } else {
        cart.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.style.display = 'flex';
            itemElement.style.justifyContent = 'space-between';
            itemElement.style.marginBottom = '10px';
            
            const name = translations[currentLang][item.nameKey];
            itemElement.innerHTML = `
                <span>${name}</span>
                <span>R$ ${item.price.toFixed(2).replace('.', ',')}</span>
            `;
            cartItemsContainer.appendChild(itemElement);
            total += item.price;
        });
    }

    totalPriceElement.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

cartIcon.addEventListener('click', () => {
    updateCartDisplay();
    cartModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target == cartModal) {
        cartModal.style.display = 'none';
    }
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
        alert(currentLang === 'pt' ? 'Compra finalizada com sucesso!' : (currentLang === 'es' ? '¡Compra completada con éxito!' : 'Purchase completed successfully!'));
        cart = [];
        updateCartCount();
        cartModal.style.display = 'none';
    } else {
        alert(translations[currentLang]['empty-cart']);
    }
});

setLanguage('pt');
