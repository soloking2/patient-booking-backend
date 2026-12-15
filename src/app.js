import express from "express";

import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import swaggerUI from "swagger-ui-express";
import { notFoundMiddleware } from "./middleware/notFoundMiddleware.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

import authRoutes from "./modules/auth/auth.routes.js";
import doctorRoutes from "./modules/doctors/doctor.routes.js";
import serviceRoutes from "./modules/services/service.routes.js";
import slotRoutes from "./modules/slots/slot.routes.js";
import appointmentRoutes from "./modules/appointments/appointment.routes.js";
import swaggerSpecs from "./config/swagger.js";


const app = express();


//Middleware
app.use(helmet());
app.use(cors({
    origin: ["http://localhost:4200", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
}))
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//Routes
app.get("/health", (req, res) => {
    res.send("API is running")
})

app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/doctors/:doctorId/slots", slotRoutes);
app.use("/api/appointments", appointmentRoutes)
app.use("/api/docs", swaggerUI.serve, swaggerUI.setup(swaggerSpecs))

app.use(notFoundMiddleware);
app.use(errorMiddleware)

export default app;


