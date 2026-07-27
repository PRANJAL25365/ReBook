const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Book = require("./models/Book");
const User = require("./models/User");

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cors());

connectDB();

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("ReBook Backend is Running 🚀");
});
app.get("/books", async(req, res) => {

    try {

        const books = await Book.find();

        res.json(books);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.get("/books/:id", async(req, res) => {

    try {

        const book = await Book.findById(req.params.id);

        res.json(book);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.post("/login", async(req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        if (user.password !== password) {

            return res.status(401).json({
                message: "Invalid password"
            });

        }

        res.status(200).json({
            message: "Login Successful",
            user: user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.post("/signup", async(req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "User already exists"
            });

        }

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({
            message: "Signup Successful"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.post("/books", async(req, res) => {
    console.log(req.body.image);

    try {

        const newBook = new Book(req.body);

        await newBook.save();

        res.status(201).json({
            message: "Book Added Successfully",
            book: newBook
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.put("/books/:id", async(req, res) => {

    try {

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true }
        );

        res.json({
            message: "Book Updated Successfully",
            book: updatedBook
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.put("/books/:id/buy", async(req, res) => {

    try {

        const { buyerId, buyerName } = req.body;

        const updatedBook = await Book.findByIdAndUpdate(

            req.params.id,

            {
                status: "Sold",
                buyerId: buyerId,
                buyerName: buyerName,
                soldAt: new Date()
            },

            { new: true }

        );

        res.json({

            message: "Book Purchased Successfully",

            book: updatedBook

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});
app.delete("/books/:id", async(req, res) => {

    try {

        await Book.findByIdAndDelete(req.params.id);

        res.json({
            message: "Book Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});