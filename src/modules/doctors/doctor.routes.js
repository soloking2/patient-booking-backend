import express from "express";
import { protect } from "../../middleware/authMiddleware.js";
import { authorize } from "../../middleware/roleMiddleware.js";
import { validate } from "../../middleware/validateMiddleware.js";
import {createDoctorSchema, updateDoctorSchema} from "./doctor.validation.js";
import {getAllDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor} from "./doctor.controller.js";

const router = express.Router();

router.use(protect)
router.get("/", getAllDoctors);

router.use(authorize("ADMIN"))
router.get("/:id", getDoctorById);
router.post("/", validate(createDoctorSchema), createDoctor);
router.put("/:id", validate(updateDoctorSchema), updateDoctor);
router.delete("/:id", deleteDoctor);


export default router;

