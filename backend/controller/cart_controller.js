import axios from "axios";
import {Cart} from "../model/model.js";

export const addToCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { productId, qty } = req.body;

    const response = await axios.get(`https://fakestoreapi.com/products/${productId}`);
    if (!response.data) return res.status(404).json({ message: "Product not found" });
    const prod= response.data;
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({ userId, items: [{ productId, title: prod.title, price: prod.price, qty }] });
    } else {
      const existingItem = cart.items.find((item) => item.productId === productId);
      if (existingItem) {
        existingItem.qty += qty;
      } else {
        cart.items.push({ productId, title: prod.title, price: prod.price, qty });
      }
      await cart.save();
    }

    res.json({ message: "Item added to cart", cart });
  } catch (error) {
    next(error);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const productId = parseInt(req.params.id);

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((item) => item.productId !== productId);
    await cart.save();

    res.json({ message: "Item removed from cart", cart });
  } catch (error) {
    next(error);
  }
};

export const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    console.log("User ID in getCart:", userId);
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ items: [], total: 0 });

    const detailedItems = await Promise.all(
      cart.items.map(async (item) => {
        return {
          productId: item.productId,
          title: item.title,
          price: item.price,
          qty: item.qty,
          subtotal: item.price * item.qty,
        };
      })
    );

    // Calculate total
    const total = detailedItems.reduce((acc, item) => acc + item.subtotal, 0);

    res.json({ items: detailedItems, total });
  } catch (error) {
    next(error);
  }
};

export const generateCheckout = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ items: [], total: 0 });

    const detailedItems = await Promise.all(
      cart.items.map(async (item) => {
        return {
          productId: item.productId,
          title: item.title,
          price: item.price,
          qty: item.qty,
          subtotal: item.price * item.qty,
        };
      })
    );

    // Calculate total
    const total = detailedItems.reduce((acc, item) => acc + item.subtotal, 0);
    const istTimestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const randomNum = Math.floor(Math.random() * 1_000_000);
    const Gst="Gstin"+randomNum;

    res.json({ items: detailedItems, total, timestamp: istTimestamp, Gst });
  } catch (error) {
    next(error);
  }
  };