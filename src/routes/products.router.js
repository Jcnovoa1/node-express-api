const express = require('express');
const router = express.Router();
const ProductManager = require('../managers/ProductManager');
const manager = new ProductManager('./products.json');

// GET /api/products/ -> Listar todos 
router.get('/', async (req, res) => {
    const products = await manager.getProducts();
    res.json(products);
});

// GET /api/products/:pid -> Traer por ID 
router.get('/:pid', async (req, res) => {
    const pid = parseInt(req.params.pid);
    const product = await manager.getProductById(pid);
    product ? res.json(product) : res.status(404).json({ error: "Producto no encontrado" });
});

// POST /api/products/ -> Agregar nuevo 
router.post('/', async (req, res) => {
    const { title, description, code, price, stock, category, thumbnails } = req.body;
    if (!title || !description || !code || !price || !stock || !category) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }
    const newProduct = await manager.addProduct({ title, description, code, price, stock, category, thumbnails: thumbnails || [] });
    res.status(201).json(newProduct);
});

// PUT /api/products/:pid -> Actualizar 
router.put('/:pid', async (req, res) => {
    const pid = parseInt(req.params.pid);
    const updated = await manager.updateProduct(pid, req.body);
    updated ? res.json(updated) : res.status(404).json({ error: "Producto no encontrado" });
});

// DELETE /api/products/:pid -> Eliminar 
router.delete('/:pid', async (req, res) => {
    const pid = parseInt(req.params.pid);
    const deleted = await manager.deleteProduct(pid);
    deleted ? res.json({ message: "Producto eliminado" }) : res.status(404).json({ error: "Producto no encontrado" });
});

module.exports = router;