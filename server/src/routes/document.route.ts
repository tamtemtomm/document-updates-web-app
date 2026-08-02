import express from "express";
import { protectRoute } from "../middleware/protectRoutes";
import { createDocument } from "../controllers/document.controllers";

const router = express.Router();

router.post("/create", protectRoute, createDocument);

export default router;