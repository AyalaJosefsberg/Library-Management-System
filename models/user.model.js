import {model, Schema} from "mongoose";
const loanSchema = new Schema({
    code: { type: Schema.Types.ObjectId, ref: "Book", required: true },
    name: { type: String, required: true },
    returnDate: Date,
}, { _id: false });
const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true, match: /^0\d{1,2}-?\d{7}$/ },
    password: { type: String, required: true, minlength: 4 },
    registrationDate: { type: Date, default: Date.now },
    borrowedBooks: [loanSchema],
    borrowHistory: [loanSchema],
});
export default model('User', userSchema);