import Book from "../models/book.model.js";

export const getAllBooks = async (req, res, next) => {
    console.log(`Request date from controller: ${req.currentDate}`);
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (err) {
        return next(err);
    }
};

export const getBook = async (req, res, next) => {
    const bookId = req.params.id;
    try {
        const book = await Book.findById(bookId);
        if (!book)
            return res.status(404).json({ message: "Book not found" });
        res.status(200).json(book);
    } catch (err) {
        return next(err);
    }
};

export const addBook = async (req, res, next) => {
    try {
        const book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch (err) {
        return next(err);
    }
};

export const changeBook = async (req, res, next) => {
    const bookId = req.params.id;
    const updatedBook = req.body;
    try {
        const book = await Book.findByIdAndUpdate(bookId, updatedBook, { new: true });
        if (!book)
            return res.status(404).json({ message: "Book not found" });
        res.status(200).json(book);
    } catch (err) {
        return next(err);
    }
};

export const deleteBook = async (req, res, next) => {
    const bookId = req.params.id;
    try {
        const book = await Book.findByIdAndDelete(bookId);
        if (!book)
            return res.status(404).json({ message: "Book not found" });
        res.status(200).json({ message: "Book deleted successfully.", book });
    } catch (err) {
        return next(err);
    }
};

export const borrowing = async (req, res, next) => {
    const { bookId, userId } = req.params;
    try {
        const book = await Book.findById(bookId);
        if (!book)
            return res.status(404).json({ message: "Book not found" });
        res.status(200).json({ message: "Not implemented yet", book });
    } catch (err) {
        return next(err);
    }
};

export const Returning = async (req, res, next) => {
    res.status(200).json({ message: "Not implemented yet" });
};