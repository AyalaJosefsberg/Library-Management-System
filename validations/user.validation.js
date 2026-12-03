import Joi from "joi";

export const userSchema = Joi.object({
    name: Joi.string().min(2).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^0\d{1,2}-?\d{7}$/).required(),
    password: Joi.string().min(4).required()
});
export const idParamSchema = Joi.object({
    id: Joi.string().length(24).hex().required()
});
export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});