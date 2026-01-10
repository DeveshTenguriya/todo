const express = require("express");
const RaLrouter = require("./routes/registerandlogin");
const Dashrouter = require("./routes/dashboard");



const app = express();

const dotenv = require("dotenv");
dotenv.config();

// Middleware for parsing cookies and used for JWT authentication
const cookieparser = require("cookie-parser");
app.use(cookieparser());

// Always establish the database connection after the [dotenv.config()] as it load the env file
// and the MONGO_URI is used in the DBconnection file.
// demo testing
// lets start the db connection
const DBconnection = require("./config/DBconnection");
DBconnection();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/user", RaLrouter);
app.use("/auth", Dashrouter);

app.listen(3000);
