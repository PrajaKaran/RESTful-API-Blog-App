const express = require('express');
const router = express.Router();
const db = require('../database');

// GET all posts
router.get('/', (req, res) => {
    const sql = `SELECT * FROM posts ORDER BY created_at DESC`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({
            message: "success",
            data: rows
        });
    });
});

// GET a single post by id
router.get('/:id', (req, res) => {
    const sql = `SELECT * FROM posts WHERE id = ?`;
    const params = [req.params.id];
    db.get(sql, params, (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json({
            message: "success",
            data: row
        });
    });
});

// POST a new post
router.post('/', (req, res) => {
    const { title, content, author } = req.body;
    
    // Basic validation
    if (!title || !content || !author) {
        return res.status(400).json({ error: 'Please provide title, content, and author' });
    }

    const sql = `INSERT INTO posts (title, content, author) VALUES (?, ?, ?)`;
    const params = [title, content, author];
    
    db.run(sql, params, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            message: "success",
            data: {
                id: this.lastID,
                title,
                content,
                author
            }
        });
    });
});

// PUT (update) an existing post
router.put('/:id', (req, res) => {
    const { title, content, author } = req.body;
    
    // Basic validation
    if (!title || !content || !author) {
        return res.status(400).json({ error: 'Please provide title, content, and author' });
    }

    const sql = `UPDATE posts SET title = ?, content = ?, author = ? WHERE id = ?`;
    const params = [title, content, author, req.params.id];
    
    db.run(sql, params, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json({
            message: "success",
            data: {
                id: req.params.id,
                title,
                content,
                author
            }
        });
    });
});

// DELETE a post
router.delete('/:id', (req, res) => {
    const sql = `DELETE FROM posts WHERE id = ?`;
    const params = [req.params.id];
    
    db.run(sql, params, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json({
            message: "success",
            changes: this.changes
        });
    });
});

module.exports = router;
