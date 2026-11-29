import express from "express";
import {
  getBarStats,
  getDashboardStats,
  getLineStats,
  getPieStats
} from "../controllers/stats.controller.js";
import { AdminOnly } from "../middlewares/auth.middleware.js";
const app = express.Router();

//Stats - /api/v1/dashboard/stats
app.get("/stats", AdminOnly, getDashboardStats);
//Stats - /api/v1/dashboard/pie
app.get("/pie", AdminOnly, getPieStats);
//Stats - /api/v1/dashboard/bar
app.get("/bar", AdminOnly, getBarStats);
//Stats - /api/v1/dashboard/line
app.get("/line", AdminOnly, getLineStats);

export default app;
