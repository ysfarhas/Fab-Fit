import userModel from "../models/userModel.js";

// ✅ ADD TO CART WITH CUSTOMIZATION
const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size, customization } = req.body;
    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};

    if (!cartData[itemId][size]) {
      cartData[itemId][size] = {
        quantity: 1,
        customization: customization || ""
      };
    } else {
      cartData[itemId][size].quantity += 1;
      if (customization) {
        cartData[itemId][size].customization = customization;
      }
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Item Added to Cart" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ UPDATE CART QUANTITY OR CUSTOMIZATION
const updateCart = async (req, res) => {
  try {
    const { userId, itemId, size, quantity, customization } = req.body;
    const userData = await userModel.findById(userId);
    let cartData = userData.cartData;

    if (!cartData[itemId]) cartData[itemId] = {};
    if (!cartData[itemId][size]) cartData[itemId][size] = {};

    cartData[itemId][size].quantity = quantity;
    if (customization !== undefined) {
      cartData[itemId][size].customization = customization;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Cart Updated" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ GET USER CART
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body;
    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};
    res.json({ success: true, cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ REMOVE ITEM FROM CART
const removeFromCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;
    const userData = await userModel.findById(userId);
    let cartData = userData.cartData;

    if (cartData[itemId] && cartData[itemId][size]) {
      delete cartData[itemId][size];

      if (Object.keys(cartData[itemId]).length === 0) {
        delete cartData[itemId];
      }

      await userModel.findByIdAndUpdate(userId, { cartData });
      res.json({ success: true, message: "Item removed from cart" });
    } else {
      res.status(400).json({ success: false, message: "Item not found in cart" });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export { addToCart, updateCart, getUserCart, removeFromCart };
