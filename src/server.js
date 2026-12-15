import env_ from "./config/env.js";
import app from "./app.js"
import { startAppointmentReminderJob } from "./jobs/appointmentReminder.js";

const PORT = env_().PORT;

// startAppointmentReminderJob()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})