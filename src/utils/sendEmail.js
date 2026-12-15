import { transporter } from "../config/mail.js";

const sendEmail = async (to, subject, html) => {
    try {
        await transporter.sendMail({
            from: process.env.MAIL_USER,
            to,
            subject,
            html
        });
    } catch (error) {
        console.log("Error sending email", error);
        throw error;
    }
}

export default sendEmail;
