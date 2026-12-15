import express from "express";
import {registerSchema, loginSchema} from "./auth.validation.js";
import {validate} from "../../middleware/validateMiddleware.js";
import {register, login, getUser} from "./auth.controller.js";
import {protect} from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/me", protect, getUser);

export default router;