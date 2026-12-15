import { configDotenv } from "dotenv";
configDotenv();


const env_ = () => ({
  PORT: process.env.PORT || 3000,
  DATABASE_URI: process.env.DATABASE_URI || "mongodb://localhost:27017",
  JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
});
export default env_;
