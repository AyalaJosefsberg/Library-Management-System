import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import bookRouter from "./routes/book.route.js";
import userRouter from "./routes/user.route.js";
import addCurrentDate from "./middlewares/currentDate.middleware.js";
import notFound from "./middlewares/errors.middleware/notFound.errors.middlware.js";
import errorHandler from "./middlewares/errors.middleware/errorHandler.errors.middleware.js";
import printDate from "./middlewares/printDate.middleware.js";
import createBlockMiddleware from "./middlewares/createBlockMiddleware.js"; 

connectDB();
const app = express();
const port = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(addCurrentDate);
app.use(printDate);
app.use(createBlockMiddleware([
    { day: 5, from: 12, to: 24 }, 
    { day: 6, from: 0, to: 22 }
]));

app.use("/api/books", bookRouter);
app.use("/api/users", userRouter);
app.use("/api/public", express.static("public"));app.use(notFound);
app.use(errorHandler);

app.listen(port, () => console.log(`Server is running on port ${port}`));