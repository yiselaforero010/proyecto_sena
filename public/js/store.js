// store.js
const Store = {
    products: [],

    init: async () => {
        await Store.fetchProducts();
        Store.renderProducts();
        Store.updateCartCount();
    },

    fetchProducts: async () => {
        try {
            const data = await Api.get('/products');
            Store.products = data;
        } catch (error) {
            console.error('Failed to fetch products', error);
        }
    },

    renderProducts: () => {
        const grid = document.getElementById('product-grid');
        if (!grid) return;

        if (Store.products.length === 0) {
            grid.innerHTML = '<p>No hay productos disponibles.</p>';
            return;
        }

        grid.innerHTML = Store.products.map(product => `
            <div class="card">
                <h3>${product.Name}</h3>
                <p>${product.Description}</p>
                <div class="price">$${product.Price}</div>
                <button class="btn" onclick="Store.addToCart(${product.Id})">Añadir al Carrito</button>
            </div>
        `).join('');
    },

    addToCart: (productId) => {
        if (!Auth.isAuthenticated()) {
            window.location.href = '/login.html';
            return;
        }

        const product = Store.products.find(p => p.Id === productId);
        if (!product) return;

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.Id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        Store.updateCartCount();
        alert('¡Producto añadido al carrito!');
    },

    updateCartCount: () => {
        // Optional: Update a cart counter in the nav if we add one
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        console.log('Cart Items:', totalItems);
    }
};

document.addEventListener('DOMContentLoaded', Store.init);
