import {prisma} from "../../config/prisma.js";
import AppError from "../../utils/AppError.js";


const getAllDoctors = async() => {
    return await prisma.doctor.findMany({
        orderBy: {createdAt: "desc"}
    })
};

const getDoctorById = async(id) => {
const doctor = await prisma.doctor.findUnique({where: {id}, include: {slots: true}});

if(!doctor) {
    throw new AppError("Doctor not found", 404);
}

return doctor;
}

const createDoctor = async (data) => {
    const existingDoctor = await prisma.doctor.findUnique({where: {email: data.email}})
    if(existingDoctor) {
        throw new AppError("Doctor with this email already exist", 400)
    }
    return await prisma.doctor.create({
        data
    })
};

const updateDoctor = async (id, data) => {
     const existingDoctor = await prisma.doctor.findUnique({where: {id}});
     if(!existingDoctor) {
        throw new AppError("Doctor not found", 404)
    }
    return await prisma.doctor.update({
        where: {id},
        data
    })
}
const deleteDoctor = async (id) => {
     const existingDoctor = await prisma.doctor.findUnique({where: {id}});
     if(!existingDoctor) {
        throw new AppError("Doctor not found", 404)
    }
    return await prisma.doctor.delete({
        where: {id},
    })
}

export {
    getAllDoctors,
    getDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor
}