import * as clinicService from "./service.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateServiceRequest:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - durationInMinutes
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           example: General Consultation
 *         description:
 *           type: string
 *           example: A general medical consultation
 *         price:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 50
 *         durationInMinutes:
 *           type: integer
 *           exclusiveMinimum: 0
 *           example: 30
 *     UpdateServiceRequest:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *         description:
 *           type: string
 *         price:
 *           type: number
 *           exclusiveMinimum: 0
 *         durationInMinutes:
 *           type: integer
 *           exclusiveMinimum: 0
 *     Service:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         price:
 *           type: number
 *         durationInMinutes:
 *           type: integer
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     ServiceSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Service'
 *     ServiceListSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: boolean
 *           example: true
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Service'
 */

/**
 * @swagger
 * /services:
 *   get:
 *     summary: Get all services
 *     tags:
 *       - Services
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Services retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServiceListSuccess'
 *       401:
 *         description: Authentication required
 */
export const getAllService = asyncHandler(async (req, res) => {
  const services = await clinicService.getAllServices();
  res.status(200).json({ status: true, data: services });
});

/**
 * @swagger
 * /services:
 *   post:
 *     summary: Create a service
 *     tags:
 *       - Services
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateServiceRequest'
 *     responses:
 *       201:
 *         description: Service created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServiceSuccess'
 *       400:
 *         description: Invalid service data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator access required
 */
export const createService = asyncHandler(async (req, res) => {
  const service = await clinicService.createService(req.body);
  res.status(201).json({ status: true, data: service });
});

/**
 * @swagger
 * /services/{id}:
 *   put:
 *     summary: Update a service
 *     tags:
 *       - Services
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateServiceRequest'
 *     responses:
 *       200:
 *         description: Service updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServiceSuccess'
 *       400:
 *         description: Invalid service data
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator access required
 *       404:
 *         description: Service not found
 */
export const updateService = asyncHandler(async (req, res) => {
  const service = await clinicService.updateService(req.params.id, req.body);
  res.status(200).json({ status: true, data: service });
});

/**
 * @swagger
 * /services/{id}:
 *   get:
 *     summary: Get a service by ID
 *     tags:
 *       - Services
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       200:
 *         description: Service found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServiceSuccess'
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Service not found
 */
export const getServiceByI = asyncHandler(async (req, res) => {
  const service = await clinicService.getServiceById(req.params.id);
  res.status(200).json({ status: true, data: service });
});

/**
 * @swagger
 * /services/{id}:
 *   delete:
 *     summary: Delete a service
 *     tags:
 *       - Services
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID
 *     responses:
 *       204:
 *         description: Service deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator access required
 *       404:
 *         description: Service not found
 */
export const deleteService = asyncHandler(async (req, res) => {
  await clinicService.deleteService(req.params.id);
  res.status(204).json({
    status: true,
    message: "Service deleted successfully",
  });
});