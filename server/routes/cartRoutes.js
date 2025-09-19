import express from 'express';
import {
addToCart,
getCart,
getAllCarts,
removeFromCart,
deleteCart,
deleteCartItem,
} from '../controllers/cartController.js';


const router = express.Router();


// Admin routes (place before param routes)
router.get('/all', getAllCarts);
router.delete('/:id', deleteCart);
router.delete('/item/:cartId/:itemId', deleteCartItem);


// User routes
router.post('/', addToCart); // { userId, email, item }
router.post('/remove', removeFromCart); // { userId, productId }
router.get('/user/:userId', getCart);


export default router;