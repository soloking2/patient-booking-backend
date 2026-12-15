import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Clinic Booking API",
            version: "1.0.0",
            description: "API for managing clinic appointments"
        },
        servers: [
            {
                url: `${process.env.NODE_ENV === 'production' ? "https://patient-booking-backend-5np6.onrender.com/" : "http://localhost/"} api/`
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {type: "http", scheme: "bearer", bearerFormat: "JWT"}
            }
        }
    },
    apis: ["./src/modules/**/**/*.js"]
};

const swaggerSpecs = swaggerJSDoc(options);
export default swaggerSpecs;