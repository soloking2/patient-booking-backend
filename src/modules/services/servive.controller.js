import * as clinicService from "./service.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

export const getAllService = asyncHandler(async(req, res) => {
    const services = await clinicService.getAllServices();
    res.status(200).json({status: true, data: services});
});

export const createService = asyncHandler(async(req, res) => {
    const service = await clinicService.createService(req.body);
     res.status(201).json({status: true, data: service});
});

export const updateService = asyncHandler(async(req, res) => {
    const service = await clinicService.updateService(req.params.id, res.body);
     res.status(200).json({status: true, data: service});
});
export const getServiceByI = asyncHandler(async(req, res) => {
    const service = await clinicService.getServiceById(req.params.id);
     res.status(200).json({status: true, data: service});
});

export const deleteService = asyncHandler(async(req, res) => {
    await clinicService.deleteService(req.params.id);
     res.status(204).json({status: true, message: "Service deleted successfully"});
});