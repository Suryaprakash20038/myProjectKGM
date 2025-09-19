import express from 'express';
import {
createOrder,
getUserOrders,
getAllOrders,
updateOrderStatus,
deleteOrder,
} from '../controllers/orderController.js';


const router = express.Router();


// Admin
router.get('/all', getAllOrders);
router.put('/:id', updateOrderStatus);
router.delete('/:id', deleteOrder);


// User
router.post('/', createOrder); // { userId, email, items, totalAmount }
router.get('/user/:userId', getUserOrders);


export default router;


