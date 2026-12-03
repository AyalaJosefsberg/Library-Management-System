import express from "express";
import { getAllBooks, getBook, addBook, deleteBook, changeBook, borrowing, Returning } from "../controllers/book.controller.js";
import { bookSchema,bookUpdateSchema,idParamSchema } from "../validations/book.validation.js";
import validate from "../middlewares/validateBody.middleware.js";
const router = express.Router();
router.get("/", getAllBooks);
router.get("/:id", getBook);
router.post("/", validate(bookSchema), addBook);
router.delete("/:id",validate(idParamSchema,"params"),deleteBook)
router.put("/:id",validate(bookUpdateSchema),changeBook)
router.patch("/:bookId/borrowing/:userId",borrowing)
router.patch("/:bookId/Returning/:userId",Returning)
export default router;