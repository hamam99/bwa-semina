const express = require('express');
const app = express();
const { create, index, find, update } = require("./controller")


app.post("/categories", create)
app.get("/categories", index)
app.get("/categories/:id", find)
app.put("/categories/:id", update)


module.exports = app
