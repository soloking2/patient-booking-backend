import cron from "node-cron";
import { prisma } from "../config/prisma.js";
import sendEmail from "../utils/sendEmail.js";

const startAppointmentReminderJob = () => {
  cron.schedule("*/5 * * * *", async () => {
    console.log("Running appointment reminder job...");
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const appointments = await prisma.appointment.findMany({
      where: {
        status: "BOOKED",
        slot: {
          date: {
            gte: now,
            lt: tomorrow,
          },
        },
      },
      include: {
        patient: true,
        doctor: true,
        service: true,
        slot: true,
      },
    });

    for (const appointment of appointments) {
      const to = appointment.patient.email;
      const subject = "Booking Appointment Confirmation";
      const html = `
        <h2>Appointment Confirmed</h2>
        <p>Hello ${appointment.patient.name},</p>
        <p>Your appointment with ${appointment.doctor.name} is confirmed</p>
        <p><strong>Service:</strong> ${appointment.service.name}</p>
        <p><strong>Date:</strong> ${appointment.slot.date.toDateString()}</p>
        <p><strong>Time:</strong> ${appointment.slot.startTime} - ${appointment.slot.endTime}</p>
        `;
      await sendEmail(to, subject, html);

      await prisma.appointment.update({
        where: {id: appointment.id},
        data: {reminderSent: true}
      })
    }
  });
};

export { startAppointmentReminderJob };
