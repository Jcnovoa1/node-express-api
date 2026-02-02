const express = require('express');
const router = express.Router();
const CartManager = require('../managers/CartManager');
const manager = new CartManager('./carts.json');

// POST /api/carts/ -> Crear nuevo carrito 
router.post('/', async (req, res) => {
    const newCart = await manager.createCart();
    res.status(201).json(newCart);
});

// GET /api/carts/:cid -> Listar productos del carrito 
router.get('/:cid', async (req, res) => {
    const cid = parseInt(req.params.cid);
    const cart = await manager.getCartById(cid);
    cart ? res.json(cart.products) : res.status(404).json({ error: "Carrito no encontrado" });
});

// POST /api/carts/:cid/product/:pid -> Agregar producto al carrito 
router.post('/:cid/product/:pid', async (req, res) => {
    const cid = parseInt(req.params.cid);
    const pid = parseInt(req.params.pid);
    const result = await manager.addProductToCart(cid, pid);
    result ? res.json(result) : res.status(404).json({ error: "No se pudo agregar" });
});

module.exports = router;