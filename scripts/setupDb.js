const sql = require('mssql');

async function setup() {
    console.log('Starting Database Setup...');

    // Standard TCP/IP connection
    const config = {
        server: 'localhost',
        options: {
            instanceName: 'SQLEXPRESS',
            trustedConnection: true,
            encrypt: false,
            trustServerCertificate: true,
            connectTimeout: 30000
        }
    };

    try {
        // Connect to Master to create DB
        const pool = await sql.connect(config);

        // Create DB if not exists
        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'MakeupStoreDB')
            BEGIN
                CREATE DATABASE MakeupStoreDB;
            END
        `);
        console.log('Database MakeupStoreDB checked/created.');

        await pool.close();

        // Connect to specific DB to create tables
        config.options.database = 'MakeupStoreDB';
        const dbPool = await sql.connect(config);

        // Create Users Table
        await dbPool.request().query(`
            IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
            BEGIN
                CREATE TABLE Users (
                    Id INT IDENTITY(1,1) PRIMARY KEY,
                    Username NVARCHAR(50) UNIQUE NOT NULL,
                    PasswordHash NVARCHAR(255) NOT NULL,
                    Role NVARCHAR(20) DEFAULT 'User' -- 'Admin' or 'User'
                );
            END
        `);
        console.log('Users table checked/created.');

        // Create Products Table
        await dbPool.request().query(`
            IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Products' AND xtype='U')
            BEGIN
                CREATE TABLE Products (
                    Id INT IDENTITY(1,1) PRIMARY KEY,
                    Name NVARCHAR(100) NOT NULL,
                    Description NVARCHAR(MAX),
                    Price DECIMAL(10, 2) NOT NULL,
                    Category NVARCHAR(50),
                    Stock INT DEFAULT 0
                );
            END
        `);
        console.log('Products table checked/created.');

        console.log('Database setup complete.');
        process.exit(0);

    } catch (err) {
        console.error('Error setting up database:', err);
        console.log('---------------------------------------------------');
        console.log('CRITICAL: Failed to connect to SQL Server.');
        console.log('Please ensure TCP/IP is ENABLED in SQL Server Configuration Manager.');
        console.log('1. Open SQL Server Configuration Manager');
        console.log('2. Go to SQL Server Network Configuration > Protocols for SQLEXPRESS');
        console.log('3. Right-click TCP/IP -> Enable');
        console.log('4. Restart SQL Server (SQLEXPRESS) Service');
        console.log('---------------------------------------------------');
        process.exit(1);
    }
}

setup();
