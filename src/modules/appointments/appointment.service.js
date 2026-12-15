import { prisma } from "../../config/prisma.js";
import AppError from "../../utils/AppError.js";

const builderSlotDateTime = (slot) => {
  const saveTimeStamp = new Date(slot.date);

  const [month, day, year] = saveTimeStamp.toLocaleDateString().split("/");
  const d = new Date(Date.UTC(+year, +month - 1, +day)).toISOString();

  const dateOnly = d.split("T")[0];
  return `${dateOnly}T${slot.startTime}`;
};

const createAppointment = async (patientId, data) => {
  const { serviceId, slotId, doctorId, notes } = data;
  const slot = await prisma.doctorSlot.findUnique({ where: { id: slotId } });
  if (!slot) throw new AppError("Slot not found", 404);

  //check if the slot is available
  if (slot.isBooked) throw new AppError("Slot is already booked", 400);

  //check if slot belongs to the doctor
  if (slot.doctorId !== doctorId)
    throw new AppError("Slot does not belong to the specified doctor", 400);

  const slotDateTime = builderSlotDateTime(slot);
  const existingAppointment = await prisma.appointment.findFirst({
    where: {
      patientId,
    },
  });

  if (existingAppointment)
    throw new AppError("Patient already has an appointment at this time", 400);

  if (slotDateTime < new Date().toISOString()) {
    throw new AppError("Cannot book an apointment in the past", 400);
  }

  const doctor = await prisma.doctor.findUnique({ where: { id: doctorId } });
  if (!doctor) throw new AppError("Doctor not found", 404);

  //check service
  const service = await prisma.clinicServer.findUnique({
    where: { id: serviceId },
  });
  if (!service) throw new AppError("Service not found", 404);

  //Create the appointment
  const appointment = await prisma.$transaction(async (tx) => {
    const newAppointment = await tx.appointment.create({
      data: {
        patientId,
        doctorId,
        serviceId,
        slotId,
        notes,
      },
      include: {
        patient: true,
        doctor: true,
        service: true,
        slot: true
      }
    });

    //Mark the slot as booked
    await tx.doctorSlot.update({
      where: { id: slotId },
      data: { isBooked: true },
    });
    return newAppointment;
  });
  return appointment;
};

const getAppointmentByPatient = async (patientId) => {
  return await prisma.appointment.findMany({
    where: {
      patientId,
    },
    include: {
      doctor: true,
      service: true,
      slot: true,
    },
  });
};
const getAppointmentsByDoctor = async (doctorId) => {
  return await prisma.appointment.findMany({
    where: {
      doctorId,
    },
    include: {
      patient: true,
      service: true,
      slot: true,
    },
  });
};

const getAppointmentById = async (appointmentId, user) => {
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: {
      patient: true,
      doctor: true,
      slot: true,
      service: true,
    },
  });

  if (!appointment) throw new AppError("Appointment not found", 404);
  if (user.role === "PATIENT" && appointment.patientId !== user.id) {
    throw new AppError("Unauthorized access to apointment details", 403);
  }
  return appointment;
};

const cancelAppointment = async (appointmentId, user) => {
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: { slot: true },
  });
  if (!appointment) throw new AppError("Appointment not found", 404);
  if (user.role === "PATIENT" && appointment.patientId !== user.id) {
    throw new AppError("Unauthorized access to apointment details", 403);
  }

  const slotDateTime = builderSlotDateTime(appointment.slot);
  const now = new Date().toISOString();

  if (slotDateTime < now)
    throw new AppError("Cannot cancel an appointment in the past", 400);

  return await prisma.$transaction(async (tx) => {
    await tx.appointment.delete({
      where: { id: appointmentId },
    });
    //Mark the slot as available
    await tx.doctorSlot.update({
      where: { id: appointment.slotId },
      data: { isBooked: false },
    });
  });
};

export {
  createAppointment,
  getAppointmentByPatient,
  getAppointmentById,
  getAppointmentsByDoctor,
  cancelAppointment,
};
