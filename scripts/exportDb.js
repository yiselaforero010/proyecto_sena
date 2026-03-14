const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function exportDb() {
    console.log('Starting Database Export...');

    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'test',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    };

    try {
        const pool = mysql.createPool(config);
        let dump = `-- Database Export for ${config.database}\n-- Generated at ${new Date().toISOString()}\n\n`;

        // Get Tables
        const [tables] = await pool.query('SHOW TABLES');
        const tableNames = tables.map(row => Object.values(row)[0]);

        for (const tableName of tableNames) {
            // Structure
            const [createTable] = await pool.query(`SHOW CREATE TABLE \`${tableName}\``);
            dump += `-- Structure for table \`${tableName}\`\n`;
            dump += `DROP TABLE IF EXISTS \`${tableName}\`;\n`;
            dump += `${createTable[0]['Create Table']};\n\n`;

            // Data
            const [rows] = await pool.query(`SELECT * FROM \`${tableName}\``);
            if (rows.length > 0) {
                dump += `-- Dumping data for table \`${tableName}\`\n`;
                const fields = Object.keys(rows[0]).map(f => `\`${f}\``).join(', ');

                for (const row of rows) {
                    const values = Object.values(row).map(val => {
                        if (val === null) return 'NULL';
                        if (typeof val === 'number') return val;
                        return `'${JSON.stringify(val).slice(1, -1).replace(/'/g, "''")}'`; // persistent escape
                    }).join(', ');
                    dump += `INSERT INTO \`${tableName}\` (${fields}) VALUES (${values});\n`;
                }
                dump += '\n';
            }
        }

        const outputPath = path.join(__dirname, '..', 'database_export.sql');
        fs.writeFileSync(outputPath, dump);
        console.log(`Database exported successfully to ${outputPath}`);
        process.exit(0);

    } catch (err) {
        console.error('Export failed:', err);
        process.exit(1);
    }
}

exportDb();
