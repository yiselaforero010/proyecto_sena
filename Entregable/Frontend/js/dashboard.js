// dashboard.js
document.addEventListener('DOMContentLoaded', async () => {
    if (!Auth.isAuthenticated()) {
        window.location.href = '/login.html';
        return;
    }

    const user = Auth.getUser();
    document.getElementById('username-display').textContent = user.username;
    document.getElementById('role-display').textContent = user.role;

    if (user.role === 'Admin') {
        document.getElementById('admin-section').classList.remove('hidden');
        loadAdminProducts();
    }
});

// Admin Functions
async function loadAdminProducts() {
    try {
        const products = await Api.get('/products');
        const list = document.getElementById('admin-product-list');
        list.innerHTML = products.map(p => `
            <div class="product-item" style="border-bottom: 1px solid #333; padding: 10px; display: flex; justify-content: space-between;">
                <span>${p.Name} ($${p.Price})</span>
                <button class="btn-secondary" onclick="deleteProduct(${p.Id})">Delete</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Failed to load products', error);
    }
}

document.getElementById('add-product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const product = {
        name: document.getElementById('p-name').value,
        description: document.getElementById('p-desc').value,
        price: parseFloat(document.getElementById('p-price').value),
        category: document.getElementById('p-cat').value,
        stock: parseInt(document.getElementById('p-stock').value)
    };

    try {
        await Api.post('/products', product);
        alert('Product added!');
        loadAdminProducts();
        e.target.reset();
    } catch (error) {
        alert(error.message);
    }
});

async function deleteProduct(id) {
    if (!confirm('Are you sure?')) return;
    try {
        await Api.delete(`/products/${id}`);
        loadAdminProducts();
    } catch (error) {
        alert(error.message);
    }
}
