// auth.js
const Auth = {
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    getUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    login: async (username, password) => {
        try {
            const response = await fetch('http://localhost:3000/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                return { success: true };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            return { success: false, message: 'Error de red' };
        }
    },

    register: async (username, password) => {
        try {
            const response = await fetch('http://localhost:3000/api/users/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();

            if (response.ok) {
                return { success: true };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            return { success: false, message: 'Error de red' };
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login.html';
    }
};

// UI Helpers
function updateNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    if (Auth.isAuthenticated()) {
        nav.innerHTML = `
            <a href="/" class="logo">LUXE GLOW</a>
            <div class="nav-links">
                <a href="/">Tienda</a>
                <a href="/cart.html">Carrito</a>
                <a href="/dashboard.html">Mi Cuenta</a>
                <a href="#" id="logout-btn">Cerrar Sesión</a>
            </div>
        `;
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            Auth.logout();
        });
    } else {
        nav.innerHTML = `
            <a href="/" class="logo">LUXE GLOW</a>
            <div class="nav-links">
                <a href="/">Tienda</a>
                <a href="/login.html">Iniciar Sesión</a>
                <a href="/register.html" class="btn">Registrarse</a>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', updateNav);
