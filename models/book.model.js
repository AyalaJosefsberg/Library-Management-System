import { model, Schema } from "mongoose";

const bookSchema = new Schema({
    name: String,
    price: Number,
    categories: [String],
    authorDetails: {
        name: String,
        phone: String,
        email: String
    },
});

export default model('Book', bookSchema);