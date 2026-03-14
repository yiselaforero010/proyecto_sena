const { pool } = require('../config/db');

exports.getAllProducts = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Products');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Products WHERE Id = ?', [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.createProduct = async (req, res) => {
    const { name, description, price, category, stock } = req.body;
    try {
        await pool.query(
            'INSERT INTO Products (Name, Description, Price, Category, Stock) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, category, stock]
        );

        res.status(201).json({ message: 'Product created' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateProduct = async (req, res) => {
    const { name, description, price, category, stock } = req.body;
    try {
        await pool.query(
            'UPDATE Products SET Name = ?, Description = ?, Price = ?, Category = ?, Stock = ? WHERE Id = ?',
            [name, description, price, category, stock, req.params.id]
        );

        res.json({ message: 'Product updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        await pool.query('DELETE FROM Products WHERE Id = ?', [req.params.id]);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
