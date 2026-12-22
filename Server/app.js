


const express = require('express');

const app = express();

app.get("/", (req, res) => {
    res.send("Hello World!");
})


const puerto = 3000;
app.listen(puerto, () => {
    console.log(`Servidor escuchando en el puerto ${puerto}`);
});