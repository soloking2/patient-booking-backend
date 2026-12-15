import * as doctorService from "./doctor.services.js";
import asyncHandler from "../../utils/asyncHandler.js";


const getAllDoctors = asyncHandler(async(req, res) => {
    const doctors =  await doctorService.getAllDoctors();
    res.status(200).json({
        status: true,
        data: doctors
    })
});

const getDoctorById = asyncHandler(async(req, res) => {
    const doctor = await doctorService.getDoctorById(req.params.id);
    res.status(200).json({
        status: true,
        data: doctor
    })
});

const createDoctor = asyncHandler(async(req, res) => {
    const doctor = await doctorService.createDoctor(req.body);
    res.status(201).json({
        status: true,
        data: doctor
    })
});

const updateDoctor = asyncHandler(async(req, res) => {
    const doctor = await doctorService.updateDoctor(req.params.id, req.body);
    res.status(200).json({
        status: true,
        data: doctor
    })
});

const deleteDoctor = asyncHandler(async(req, res) => {
    await doctorService.deleteDoctor(req.params.id);
    res.json({status: true, message: "Doctor deleted successfully"})
    
});

export {
    getAllDoctors,
    getDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor
}

