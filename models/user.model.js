import {model, Schema} from "mongoose";
import bcrypt from "bcrypt";

const loanSchema = new Schema({
    code: { type: Schema.Types.ObjectId, ref: "Book" },
    name: { type:String},
    returnDate: { type: Date},
}, { _id: false });
const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, match: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, unique: true, lowercase: true },
    phone: { type: String, required: true, match: /^0\d{1,2}-?\d{7}$/ },
    password: { type: String, required: true, minlength: 4 },
    registrationDate: { type: Date, default: Date.now },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    borrowedBooks: [loanSchema],
    borrowHistory: [loanSchema],
});

userSchema.statics.authenticate = async function (email, password) {
    email = email.toLowerCase();
    const user = await this.findOne({ email });
    const isMatch = user&&await bcrypt.compare(password, user.password);
    if (!isMatch) {
        const err = new Error("Email or password is incorrect");
        err.status = 401;
        throw err;
    }
    return user; 
};
userSchema.set('toJSON', {
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.password;
        return ret;
    }
});
userSchema.pre('save',async function (next) {
    if(!this.isModified('password')) return;
    this.password=await bcrypt.hash(this.password,10);
});
export default model('User', userSchema);