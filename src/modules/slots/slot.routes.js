import express from "express";
import { createSlot, getDoctorSlots } from "./slot.controller.js";
import { createSlotSchema } from "./slot.validation.js";
import { protect } from "../../middleware/authMiddleware.js";
import { authorize } from "../../middleware/roleMiddleware.js";
import { validate } from "../../middleware/validateMiddleware.js";

const slotRoutes = express.Router({mergeParams: true});

slotRoutes.use(protect)
slotRoutes.use(authorize("ADMIN", "PATIENT"))
slotRoutes.get("/", getDoctorSlots);
slotRoutes.post("/", validate(createSlotSchema), createSlot);

export default slotRoutes;


