import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const productSchema = new mongoose.Schema({
id:{
  type: Number,
  required: true,
},
title:{
  type: String,
  required: true,
},
price:{
  type: Number,
  required: true,
},
description:{
  type: String
},
category:{
  type: String
},
image_url:{
  type: String
}
});

const cartItemSchema = new mongoose.Schema({
  productId: { 
    type:Number,
    required: true
  },
  title:{
    type: String,
    required: true
  },
  price:{
    type: Number,
    required: true
  },
  qty:{
    type: Number,
    required: true,
    min: 1
   },
});

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [cartItemSchema],
});

const Cart = mongoose.model("Cart", cartSchema);
const products = mongoose.model("Product", productSchema);
const users = mongoose.model("User", userSchema);

export  {users, products, Cart};