import express from "express";
import {protect} from "../../middleware/authMiddleware.js"
import {authorize} from "../../middleware/roleMiddleware.js";
import {validate} from "../../middleware/validateMiddleware.js";
import { createAppointmentSchema } from "./appointment.validation.js";
import {
  createAppointment,
  getAppointmentByDoctor,
  getAppointmentByPatient,
  getAppointmentById,
  cancelAppointment
} from "./appointment.controller.js";

const appointmentRoutes = express.Router();

appointmentRoutes.use(protect);
appointmentRoutes.use(authorize("ADMIN", "PATIENT"))
appointmentRoutes.post("/", validate(createAppointmentSchema), createAppointment);
appointmentRoutes.get("/patient", getAppointmentByPatient);
appointmentRoutes.get("/doctor", getAppointmentByDoctor);
appointmentRoutes.get("/:id", getAppointmentById);
appointmentRoutes.delete("/:id", cancelAppointment)

export default appointmentRoutes;
