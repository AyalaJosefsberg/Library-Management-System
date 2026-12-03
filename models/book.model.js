import { model, Schema } from "mongoose";
const CATEGORIES = ["Fiction", "Non-Fiction", "Science", "Mathematics", "History", "Biography", "Children", "Fantasy", "Mystery", "Romance", "Horror", "Self-Help", "Health", "Travel", "Religion", "Science Fiction", "Poetry", "Art", "Cookbook", "Graphic Novel"];
const bookSchema = new Schema({
    name: { type: String, required: true, minlength: 2, maxlength: 20, unique: true },
    price: { type: Number, required: true },
    categories: [{ type: String, enum: CATEGORIES }],
    authorDetails: {
        name: String,
        phone: String,
        email: String
    },
    borrowedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
});

export default model('Book', bookSchema);