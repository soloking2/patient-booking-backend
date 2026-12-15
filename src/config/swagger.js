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
                url: "http://localhost:3000/api"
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