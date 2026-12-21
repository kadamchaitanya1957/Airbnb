const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    country: String,
    image: {
        url: {
            type: String,
            default: "https://plus.unsplash.com/premium_photo-1682377521697-bc598b52b08a?q=80&w=915&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        filename: String,
    },
    location: String,
    price: Number,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;