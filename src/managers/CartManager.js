const fs = require('fs').promises;

class CartManager {
    constructor(path) {
        this.path = path;
    }

    async getCarts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return []; // Si no existe el archivo, devuelve array vacío 
        }
    }

    async createCart() {
        const carts = await this.getCarts();
        const newCart = {
            id: carts.length > 0 ? carts[carts.length - 1].id + 1 : 1, // ID autogenerado 
            products: [] // Inicializa con array de productos vacío 
        };
        carts.push(newCart);
        await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
        return newCart;
    }

    async getCartById(id) {
        const carts = await this.getCarts();
        return carts.find(c => c.id === id);
    }

    async addProductToCart(cartId, productId) {
        const carts = await this.getCarts();
        const cartIndex = carts.findIndex(c => c.id === cartId);

        if (cartIndex === -1) return null; // Carrito no encontrado

        // Buscamos si el producto ya existe en ese carrito
        const productIndex = carts[cartIndex].products.findIndex(p => p.product === productId);

        if (productIndex !== -1) {
            // Si ya existe, incrementamos la cantidad 
            carts[cartIndex].products[productIndex].quantity++;
        } else {
            // Si es nuevo, lo agregamos con quantity 1 
            carts[cartIndex].products.push({ product: productId, quantity: 1 });
        }

        await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
        return carts[cartIndex];
    }
}

module.exports = CartManager;