import express from "express";
import { getAllBooks, getBook, addBook, deleteBook, changeBook, borrowing, returning } from "../controllers/book.controller.js";
import { bookSchema,bookUpdateSchema,idParamSchema, borrowParamsSchema} from "../validations/book.validation.js";
import validate from "../middlewares/validate.middleware.js";
const router = express.Router();
router.get("/", getAllBooks);
router.get("/:id", validate(idParamSchema, "params"), getBook);   
router.post("/", validate(bookSchema), addBook);
router.delete("/:id",validate(idParamSchema,"params"),deleteBook)
router.put("/:id",validate(bookUpdateSchema),changeBook)
router.patch("/:bookId/borrowing/:userId",validate(borrowParamsSchema),borrowing)
router.patch("/:bookId/Returning/:userId",validate(borrowParamsSchema),returning)
export default router; 