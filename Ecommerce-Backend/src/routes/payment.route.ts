import express from "express";
import {
  allCoupon,
  applyDiscount,
  createPaymentIntent,
  deleteCoupon,
  newCoupon,
  updateCoupon,
  getCoupon
} from "../controllers/payment.controller.js";
import { AdminOnly } from "../middlewares/auth.middleware.js";
const app = express.Router();

//route - /api/v1/payment/create
app.post("/create", createPaymentIntent);
//route - /api/v1/payment/coupon/new
app.post("/coupon/new", AdminOnly, newCoupon);
//route - /api/v1/payment/coupon/discount
app.get("/discount", applyDiscount);
//route - /api/v1/payment/coupon/all
app.get("/coupon/all", AdminOnly, allCoupon);
//route - /api/v1/payment/coupon/:id
app
  .route("/coupon/:id")
  .get(AdminOnly, getCoupon)
  .delete(AdminOnly, deleteCoupon)
  .put(AdminOnly, updateCoupon);

export default app;
