const express = require("express");
const app = express();
const { create, index, find, update, destroy } = require("./controller");
const uploadMiddleWare = require("../../../middlewares/multer");

app.post("/images", uploadMiddleWare.single("avatar"), create);

module.exports = app;
