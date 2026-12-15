import {prisma} from "../../config/prisma.js";
import AppError from "../../utils/AppError.js";

const getAllServices = async () => {
    return await prisma.clinicServer.findMany({orderBy: {createdAt: 'desc'}})
}

const getServiceById = async(id) => {
    const service = await prisma.clinicServer.findUnique({where: {id}});
    if(!service) {
        throw new AppError("Service not found", 404);
    }
    return service;
}

const createService = async(data) => {
    return await prisma.clinicServer.create({data});
}

const updateService = async(id, data) => {
     const service = await prisma.clinicServer.findUnique({where: {id}});
     if(!service) {
        throw new AppError("Service not found", 404);
    }
    return await prisma.clinicServer.update({where: {id}, data})
}

const deleteService = async(id) => {
    await prisma.clinicServer.delete({where: {id}})
}

export {
    getAllServices,
    getServiceById,
    createService,
    updateService,
    deleteService
}