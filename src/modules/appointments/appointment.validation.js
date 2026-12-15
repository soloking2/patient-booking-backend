import * as z from "zod";

const createAppointmentSchema = z.object({
    
        doctorId: z.string().min(1, "Doctor ID is required"),
        slotId: z.string().min(1, "Slot Id is required"),
        serviceId: z.string().min(1, "Service Id is required"),
        notes: z.string().min(1, "Notes is required")
});

export {createAppointmentSchema};