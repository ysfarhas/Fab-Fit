import express from 'express';
import {
  addToCart,
  updateCart,
  getUserCart,
  removeFromCart // ✅ Import the new controller
} from '../controllers/cartController.js';

import authUser from '../middleware/auth.js';

const cartRouter = express.Router();

// Existing routes
cartRouter.post('/add', authUser, addToCart);
cartRouter.post('/update', authUser, updateCart);
cartRouter.post('/get', authUser, getUserCart);

// ✅ New route for removing items from the cart
cartRouter.post('/remove', authUser, removeFromCart);

export default cartRouter;
