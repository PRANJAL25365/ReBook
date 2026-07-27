const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    author: {
        type: String
    },

    category: {
        type: String
    },

    course: {
        type: String
    },

    subject: {
        type: String
    },

    condition: {
        type: String
    },

    description: {
        type: String
    },

    city: {
        type: String
    },

    price: {
        type: Number,
        required: true
    },

    contact: {
        type: String,
        required: true
    },

    image: {
        type: String
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    ownerName: {
        type: String
    },

    status: {
        type: String,
        default: "Available"
    },

    buyerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    buyerName: {
        type: String,
        default: null
    },

    soldAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Book", bookSchema);