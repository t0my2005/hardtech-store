


const express = require('express');
const mongoose = require("mongoose");
const env = require("./config/environments");
const connectDB = require("./config/db");



const app = express();

app.use(express.json()); // Middleware para que Express entienda JSON en el body
connectDB();

app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.get("/api/products", async (req, res) => {
    try {
        const products = await mongoose.connection.db
            .collection("products")
            .find({})
            .toArray();
        res.json(products);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


const puerto = 3000;
app.listen(puerto, () => {
    console.log(`Servidor escuchando en el puerto ${puerto}`);
});