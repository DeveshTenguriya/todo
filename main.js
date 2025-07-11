const express = require("express");
const RaLrouter = require("./routes/registerandlogin");
const Dashrouter= require("./routes/dashboard")
const dotenv = require("dotenv");

const app = express();
dotenv.config();

// Always establish the database connection after the [dotenv.config()] as it load the env file
// and the MONGO_URI is used in the DBconnection file.
const DBconnection = require("./config/DBconnection");
DBconnection();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/user", RaLrouter);
app.use("/auth",Dashrouter)

app.listen(3000);
