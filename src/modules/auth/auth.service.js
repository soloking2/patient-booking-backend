import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import env_ from "../../config/env.js"
import {prisma} from "../../config/prisma.js";
import AppError from "../../utils/AppError.js";

const generateToken = (id) => {
    return jwt.sign({id: id}, env_().JWT_SECRET, {
        expiresIn: env_().JWT_EXPIRES_IN
    })
}

const registerUser = async (data) => {
    const {name, email, password} = data;
    const existingUser = await prisma.user.findUnique({where: {email}});
    if(existingUser) throw new AppError("Email already in use", 400);

    //Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: "PATIENT"
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
    const token = generateToken(user.id);
    return {user, token};
}

const loginUser = async(data) => {
    const {email, password} = data;
    const user = await prisma.user.findUnique({where: {email}, omit: {
        password: false
    }},);
    if(!user || !(await bcrypt.compare(password, user.password))) throw new AppError("Invalid email or password", 401);

    const token = generateToken(user.id);
    delete user.password;
    return {
        token, user
    }
}

const getMe = async(userId) => {
    const user = await prisma.user.findUnique({
        where: {id: userId},
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    })
    return {user};
}

export {
    registerUser,
    loginUser,
    getMe
}