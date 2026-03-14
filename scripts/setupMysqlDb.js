const mysql = require('mysql2/promise');
require('dotenv').config();
const bcrypt = require('bcryptjs');

async function setup() {
    console.log('Starting Database Setup (MySQL)...');

    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    };

    try {
        // 1. Connect to MySQL Server (no specific DB yet) to create DB
        const connection = await mysql.createConnection(config);

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        console.log(`Database ${process.env.DB_NAME} checked/created.`);

        await connection.end();

        // 2. Connect to the specific Database
        config.database = process.env.DB_NAME;
        const pool = mysql.createPool(config);

        // 3. Create Users Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS Users (
                Id INT AUTO_INCREMENT PRIMARY KEY,
                Username VARCHAR(50) UNIQUE NOT NULL,
                PasswordHash VARCHAR(255) NOT NULL,
                Role VARCHAR(20) DEFAULT 'User'
            );
        `);
        console.log('Users table checked/created.');

        // 4. Create Products Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS Products (
                Id INT AUTO_INCREMENT PRIMARY KEY,
                Name VARCHAR(100) NOT NULL,
                Description TEXT,
                Price DECIMAL(10, 2) NOT NULL,
                Category VARCHAR(50),
                Stock INT DEFAULT 0
            );
        `);
        console.log('Products table checked/created.');

        // 5. Seed Admin User
        const adminUsername = 'admin';
        const adminPassword = 'admin123';
        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        // Check if admin exists
        const [users] = await pool.query('SELECT * FROM Users WHERE Username = ?', [adminUsername]);
        if (users.length === 0) {
            await pool.query('INSERT INTO Users (Username, PasswordHash, Role) VALUES (?, ?, ?)',
                [adminUsername, hashedPassword, 'Admin']);
            console.log('Admin user created.');
        } else {
            console.log('Admin user already exists.');
        }

        // 6. Seed Products
        const products = [
            {
                Name: 'Labial Mate Terciopelo',
                Description: 'Larga duración, acabado suave y color intenso.',
                Price: 25.00,
                Category: 'Labios',
                Stock: 100
            },
            {
                Name: 'Base Líquida Radiance',
                Description: 'Cobertura media a total, acabado natural y luminoso.',
                Price: 45.00,
                Category: 'Rostro',
                Stock: 50
            },
            {
                Name: 'Paleta de Sombras Pastel',
                Description: '12 tonos suaves y pigmentados para looks soñadores.',
                Price: 35.00,
                Category: 'Ojos',
                Stock: 30
            },
            {
                Name: 'Máscara de Pestañas Volumen',
                Description: 'Volumen extremo sin grumos, resistente al agua.',
                Price: 18.00,
                Category: 'Ojos',
                Stock: 80
            },
            {
                Name: 'Iluminador Polvo de Hadas',
                Description: 'Brillo etéreo para resaltar tus mejores rasgos.',
                Price: 22.00,
                Category: 'Rostro',
                Stock: 40
            },
            {
                Name: 'Delineador Líquido Precisión',
                Description: 'Punta fina para un delineado perfecto y duradero.',
                Price: 15.00,
                Category: 'Ojos',
                Stock: 60
            },
            {
                Name: 'Rubor en Crema Melocotón',
                Description: 'Tono natural y fácil de difuminar para un aspecto saludable.',
                Price: 20.00,
                Category: 'Rostro',
                Stock: 45
            }
        ];

        for (const product of products) {
            const [existing] = await pool.query('SELECT * FROM Products WHERE Name = ?', [product.Name]);
            if (existing.length === 0) {
                await pool.query('INSERT INTO Products (Name, Description, Price, Category, Stock) VALUES (?, ?, ?, ?, ?)',
                    [product.Name, product.Description, product.Price, product.Category, product.Stock]);
                console.log(`Product ${product.Name} added.`);
            } else {
                console.log(`Product ${product.Name} already exists.`);
            }
        }

        console.log('Database setup and seeding complete.');
        process.exit(0);

    } catch (err) {
        console.error('Error setting up database:', err);
        process.exit(1);
    }
}

setup();
