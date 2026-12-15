import * as appointmentService from "./appointment.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import sendEmail from "../../utils/sendEmail.js";

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateAppointmentRequest:
 *       type: object
 *       required:
 *         - doctorId
 *         - serviceId
 *         - slotId
 *         - notes
 *       properties:
 *         doctorId:
 *           type: string
 *           description: ID of the doctor
 *         serviceId:
 *           type: string
 *           description: ID of the clinic service
 *         slotId:
 *           type: string
 *           description: ID of the doctor slot to book
 *         notes:
 *           type: string
 *           description: Notes for the appointment
 *     Appointment:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         patientId:
 *           type: string
 *         doctorId:
 *           type: string
 *         serviceId:
 *           type: string
 *         slotId:
 *           type: string
 *         notes:
 *           type: string
 *         patient:
 *           type: object
 *         doctor:
 *           type: object
 *         service:
 *           type: object
 *         slot:
 *           type: object
 *     AppointmentSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Appointment'
 *     AppointmentListSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: boolean
 *           example: true
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Appointment'
 */

/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Create an appointment
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateAppointmentRequest'
 *     responses:
 *       201:
 *         description: Appointment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AppointmentSuccess'
 *       400:
 *         description: Invalid request, unavailable slot, or slot already booked
 *       404:
 *         description: Slot, doctor, or service not found
 *       401:
 *         description: Authentication required
 */
const createAppointment = asyncHandler(async (req, res) => {
  const patientId = req.user.id;
  const { doctorId, serviceId, slotId, notes } = req.body;
  const appointment = await appointmentService.createAppointment(patientId, {
    doctorId,
    serviceId,
    slotId,
    notes,
  });

//   Send email
const to = appointment.patient.email;
const subject = "Booking Appointment Confirmation";
const html = `
  <h2>Appointment Confirmed</h2>
  <p>Hello ${appointment.patient.name},</p>
  <p>Your appointment with ${appointment.doctor.name} is confirmed</p>
  <p><strong>Service:</strong> ${appointment.service.name}</p>
  <p><strong>Date:</strong> ${appointment.slot.date.toDateString()}</p>
  <p><strong>Time:</strong> ${appointment.slot.startTime} - ${appointment.slot.endTime}</p>
`;
await sendEmail(to, subject, html);

  res.status(201).json({ status: true, data: appointment });
});

/**
 * @swagger
 * /appointments/{id}:
 *   get:
 *     summary: Get an appointment by ID
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID
 *     responses:
 *       200:
 *         description: Appointment found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AppointmentSuccess'
 *       403:
 *         description: Patient is not authorized to view this appointment
 *       404:
 *         description: Appointment not found
 *       401:
 *         description: Authentication required
 */
const getAppointmentById = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.getAppointmentById(
    req.params.id,
    req.user,
  );
  res.status(200).json({ status: true, data: appointment });
});

/**
 * @swagger
 * /appointments/patient:
 *   get:
 *     summary: Get appointments for the authenticated patient
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Patient appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AppointmentListSuccess'
 *       401:
 *         description: Authentication required
 */
const getAppointmentByPatient = asyncHandler(async (req, res) => {
  const patientId = req.user.id;
  const appointments =
    await appointmentService.getAppointmentByPatient(patientId);
  res.status(200).json({ status: true, data: appointments });
});

/**
 * @swagger
 * /appointments/doctor:
 *   get:
 *     summary: Get appointments for the authenticated doctor
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Doctor appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AppointmentListSuccess'
 *       401:
 *         description: Authentication required
 */
const getAppointmentByDoctor = asyncHandler(async (req, res) => {
  const doctorId = req.user.id;
  const appointments =
    await appointmentService.getAppointmentsByDoctor(doctorId);
  res.status(200).json({ status: true, data: appointments });
});

/**
 * @swagger
 * /appointments/{id}:
 *   delete:
 *     summary: Cancel an appointment
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID
 *     responses:
 *       204:
 *         description: Appointment cancelled successfully
 *       400:
 *         description: Appointment cannot be cancelled because it is in the past
 *       403:
 *         description: Patient is not authorized to cancel this appointment
 *       404:
 *         description: Appointment not found
 *       401:
 *         description: Authentication required
 */
const cancelAppointment = asyncHandler(async (req, res) => {
  const appointmentId = req.params.id;
  await appointmentService.cancelAppointment(appointmentId, req.user);
  res
    .status(204)
    .json({ status: true, message: "Appointment cancelled successfully" });
});

export {
  createAppointment,
  getAppointmentByDoctor,
  getAppointmentByPatient,
  getAppointmentById,
  cancelAppointment,
};
