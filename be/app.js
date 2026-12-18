var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");

var app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
const V1 = "/api/v1/cms";

//routers
const categoriesRouter = require("./app/api/v1/categories/router");
const imagesRouter = require("./app/api/v1/images/router");
const errorHandlerMiddleWare = require("./app/middlewares/handler-error");
const notFoundMiddleWare = require("./app/middlewares/not-found");

app.use("/", indexRouter);
// app.use('/', (req, res) => {
//   res.status(200).json({
//     message:"welcome to be"
//   })
// });
// app.use('/users', usersRouter);
app.use(V1, categoriesRouter);
app.use(V1, imagesRouter);

app.use(notFoundMiddleWare);
app.use(errorHandlerMiddleWare);

module.exports = app;
