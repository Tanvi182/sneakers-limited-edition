const express = require('express');
const database = require('./config/database.config');
const cookieParser = require("cookie-parser");
const cors = require("cors");

require("dotenv").config();
const bodyParser = require('body-parser')
const routes = require("./routes/index");
const app = express();


//DB
database();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded());


//local development for frontend
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// Main API routes
app.use('/api', routes);

//Demo Api
app.get('/health', (req, res) => {
    res.status(200).send('Server is Working on.. run for e-commerve api');
})


module.exports = app;