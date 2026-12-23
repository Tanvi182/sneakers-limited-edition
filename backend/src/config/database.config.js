const mongoose = require('mongoose');


const database = () => {

    mongoose.connect('mongodb://127.0.0.1:27017/sneakers')
      .then(() => console.log('Connected to E-Commerce Database!'))
      .catch((err) => console.log('Connection Error', err));
};

module.exports = database;