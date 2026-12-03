import Joi from "joi";

export const bookSchema = Joi.object({
    name: Joi.string().min(2).max(20).required(),
    price: Joi.number().positive().required(),
    categories: Joi.array().items(Joi.string()).min(1).required(),
    authorDetails: Joi.object({
        name: Joi.string().required(),
        phone: Joi.string().pattern(/^0\d{1,2}-?\d{7}$/).required(),
        email: Joi.string().email().required()
    }).required()
});

export const bookUpdateSchema = bookSchema.fork(
    ["name", "price", "categories", "authorDetails"],
    (field) => field.optional()
);
export const idParamSchema = Joi.object({
    id: Joi.string().length(24).hex().required()
});
export const borrowParamsSchema = Joi.object({
    bookId: Joi.string().length(24).hex().required(),
    userId: Joi.string().length(24).hex().required()
});