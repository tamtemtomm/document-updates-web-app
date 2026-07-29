import express from "express";
import {signup, login, logout, getMe} from "../controllers/auth.controller";
import { protectRoute } from "../middleware/protectRoutes";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", protectRoute, getMe)

export default router;
