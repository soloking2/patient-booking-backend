import * as z from "zod";

const createDoctorSchema = z.object({
    name: z.string().min(2, "Name is required"),
    specialization: z.string().min(2, "Specilization is required"),
    email: z.email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits").optional(),
    bio: z.string().optional()
});

const updateDoctorSchema = z.object({
    name: z.string().min(2, "Name is required").optional(),
    specialization: z.string().min(2, "Specilization is required").optional(),
    email: z.email("Invalid email address").optional(),
    phone: z.string().min(10, "Phone number must be at least 10 digits").optional(),
    bio: z.string().optional()
})

export {createDoctorSchema, updateDoctorSchema}