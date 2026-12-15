import * as slotService from "./slot.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

const createSlot = asyncHandler(async(req, res) => {
    const doctorId = req.params.doctorId;
    const slot = await slotService.createSlot(doctorId, req.body);
    res.status(201).json({status: true, data: slot});
});

const getDoctorSlots = asyncHandler(async(req, res) => {
    let slots;
    const doctorId = req.params.doctorId;
    if(req.query.available) {
        const available = Boolean(req.query.available);
        slots = await slotService.getDoctorSlot(doctorId, available)
    } else {
        slots = await slotService.getDoctorSlot(doctorId)
    }
    res.status(200).json({status:  true, data: slots});
})

export {createSlot, getDoctorSlots};