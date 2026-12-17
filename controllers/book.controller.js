import Book from "../models/book.model.js";
import User from "../models/user.model.js";

export const getAllBooks = async (req, res, next) => {
    console.log(`Request date from controller: ${req.currentDate}`);
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (err) {
        return next(err);
    }
};

export const getBookById = async (req, res, next) => {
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

export const getBookByCategory = async (req, res, next) => {
    const category = req.params.category;
    try {
        const books = await Book.find({ categories: category });
        if (books.length === 0) {
            return res.status(404).json({ message: "No books found in this category" });
        }
        res.status(200).json(books);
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
        const user = await User.findById(userId);
        if (!book)
            return res.status(404).json({ message: "Book not found" });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        if(book.borrowedBy)
            return res.status(400).json({ message: "Book is already borrowed" });
        if(user.borrowedBooks.length >= 3)
            return res.status(400).json({ message: "User has reached the maximum number of borrowed books" });
        book.borrowedBy = user._id;
        user.borrowedBooks.push({ code: book._id, name: book.name, returnDate: null });
        await user.save();
        await book.save();
        res.status(200).json({ message: "Book borrowed successfully", book });
    } catch (err) {
        return next(err);
    }
};

export const returning = async (req, res, next) => {
    const { bookId, userId } = req.params;
    try {
        const book = await Book.findById(bookId);
        const user = await User.findById(userId);
        if (!book)
            return res.status(404).json({ message: "Book not found" });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        if (!book.borrowedBy || book.borrowedBy.toString() !== user._id.toString())
            return res.status(400).json({ message: "This book is not borrowed by this user" });
        book.borrowedBy = null; 
        user.returnDate = new Date();
        user.borrowedBooks = user.borrowedBooks.filter(loan => loan.code.toString() !== book._id.toString());
        user.borrowHistory.push({ code: book._id, name: book.name, returnDate: user.returnDate });
        await user.save();
        await book.save();
        res.status(200).json({ message: "Book returned successfully", book });
    }
    catch (err) {
        return next(err);
    }
};
export const uploadBookImage = async (req, res, next) => {
    try {
        if (!req.file) {    
            return res.status(400).json({ message: "No file uploaded" });
        }
        
        const book = await Book.findByIdAndUpdate(req.params.id, { image: req.file.path }, { new: true });
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json({ message: "Book image uploaded successfully", book });
    } catch (err) {
        return next(err);
    }
};