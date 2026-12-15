import * as slotService from "./slot.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateSlotRequest:
 *       type: object
 *       required:
 *         - date
 *         - startTime
 *         - endTime
 *       properties:
 *         date:
 *           type: string
 *           format: date
 *           example: "2026-12-20"
 *         startTime:
 *           type: string
 *           example: "09:00"
 *         endTime:
 *           type: string
 *           example: "09:30"
 *     DoctorSlot:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         doctorId:
 *           type: string
 *         date:
 *           type: string
 *           format: date-time
 *         startTime:
 *           type: string
 *         endTime:
 *           type: string
 *         isBooked:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     DoctorSlotSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/DoctorSlot'
 *     DoctorSlotListSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: boolean
 *           example: true
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/DoctorSlot'
 */

/**
 * @swagger
 * /doctors/{doctorId}/slots:
 *   post:
 *     summary: Create a doctor slot
 *     tags:
 *       - Slots
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateSlotRequest'
 *     responses:
 *       201:
 *         description: Slot created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DoctorSlotSuccess'
 *       400:
 *         description: Invalid date, past date, or duplicate slot
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Doctor not found
 */
const createSlot = asyncHandler(async (req, res) => {
  const doctorId = req.params.doctorId;
  const slot = await slotService.createSlot(doctorId, req.body);
  res.status(201).json({ status: true, data: slot });
});

/**
 * @swagger
 * /doctors/{doctorId}/slots:
 *   get:
 *     summary: Get slots for a doctor
 *     tags:
 *       - Slots
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor ID
 *       - in: query
 *         name: available
 *         required: false
 *         schema:
 *           type: boolean
 *         description: Only return unbooked slots
 *     responses:
 *       200:
 *         description: Doctor slots retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DoctorSlotListSuccess'
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Insufficient permissions
 *       404:
 *         description: Doctor not found
 */
const getDoctorSlots = asyncHandler(async (req, res) => {
  let slots;
  const doctorId = req.params.doctorId;
  if (req.query.available) {
    const available = req.query.available === "true";
    slots = await slotService.getDoctorSlot(doctorId, available);
  } else {
    slots = await slotService.getDoctorSlot(doctorId);
  }
  res.status(200).json({ status: true, data: slots });
});

export { createSlot, getDoctorSlots };