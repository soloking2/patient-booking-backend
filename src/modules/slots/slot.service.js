import {prisma} from "../../config/prisma.js";
import AppError from "../../utils/AppError.js";

const createSlot = async (doctorId, doctorSlot) => {
    //Check if doctor exists
    const doctor = await prisma.doctor.findUnique({where: {id: doctorId}});
    if(!doctor) throw new AppError("Doctor not found", 404);

    //Parse the data;
    const slotDate = new Date(doctorSlot.date);
    const now = new Date();
    if(Number.isNaN(slotDate.getTime())) {
        throw new AppError("Invalid date format. Expected YYYY-MM-DD.", 400)
    }
    if(slotDate < now) {
        throw new AppError("Cannot create a slot date for a past date.", 400)
    }
    slotDate.setHours(0, 0, 0, 0);

    //Prevent duplicate: check if same doctor already has a slot at this date/time
    const duplicate = await prisma.doctorSlot.findFirst({
        where: {
            doctorId,
            date: slotDate,
            startTime: doctorSlot.startTime
        }
    });
    if(duplicate) throw new AppError("A slot already exists for this doctor at the given time and date", 400);

    return await prisma.doctorSlot.create({
        data: {
            doctorId,
            date: slotDate,
            startTime: doctorSlot.startTime,
            endTime: doctorSlot.endTime,

        }
    })
}

const getDoctorSlot = async(doctorId, availableSlot=null) => {
    const doctor = await prisma.doctor.findUnique({where: {id: doctorId}});
    if(!doctor) throw new AppError("Doctor not found", 404);
    
    return await prisma.doctorSlot.findMany({where: 
        {doctorId, ...(availableSlot ? {isBooked : false} : {})},
        orderBy: {
            date: "asc"
        }
    })
}

export {createSlot, getDoctorSlot};