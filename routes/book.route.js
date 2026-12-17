import express from "express";
import { getAllBooks, getBookById,getBookByCategory, addBook, deleteBook, changeBook, borrowing, returning ,uploadBookImage} from "../controllers/book.controller.js";
import { bookSchema,bookUpdateSchema,idParamSchema, borrowParamsSchema,categoryParamSchema} from "../validations/book.validation.js";
import {checkAuth,checkSelfOrAdmin} from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import {upload} from "../middlewares/upload.middleware.js";
const router = express.Router();
router.get("/", getAllBooks);
router.get("/:id", validate(idParamSchema, "params"), getBookById);   
router.get("/category/:category", validate(categoryParamSchema, "params"), getBookByCategory);   
router.post("/", validate(bookSchema), addBook);
router.delete("/:id",validate(idParamSchema,"params"),deleteBook)
router.put("/:id",validate(bookUpdateSchema),changeBook)
router.patch("/:bookId/borrowing/:userId",checkAuth,checkSelfOrAdmin, validate(borrowParamsSchema, "params"), borrowing)
router.patch("/:bookId/returning/:userId",checkAuth,checkSelfOrAdmin, validate(borrowParamsSchema, "params"), returning)
router.patch("/:id/upload-image", upload.single("image"), validate(idParamSchema, "params"), uploadBookImage);
export default router; 