import Joi from "joi";

export const userSchema = Joi.object({
    name: Joi.string().min(2).required(),
    email: Joi.string().pattern(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/).email(),
    phone: Joi.string().pattern(/^0\d{1,2}-?\d{7}$/).required(),
    password: Joi.string().min(4).required(),
    role: Joi.string().valid("user", "admin").default("user")
});
export const idParamSchema = Joi.object({
    id: Joi.string().length(24).hex().required()
}); 
export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});
export const userUpdateSchema = userSchema
    .fork(["name", "phone"], (field) => field.optional())
    .keys({ password: Joi.forbidden() 
});