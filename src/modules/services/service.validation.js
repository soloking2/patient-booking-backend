import * as z from "zod";

const createServiceSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
    price: z.number().positive("Price must be a positive number"),
    durationInMinutes: z.number().positive("Duration must be a positive number")
})
const updateServiceSchema = z.object({
    name: z.string().min(1, "Name is required").optional(),
    description: z.string().optional(),
    price: z.number().positive("Price must be a positive number").optional(),
    durationInMinutes: z.number().positive("Duration must be a positive number").optional()
});

export {createServiceSchema, updateServiceSchema};
