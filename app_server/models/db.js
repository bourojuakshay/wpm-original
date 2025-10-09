var mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/wpmdb'); // replace with your DB name

mongoose.connection.on('connected', function () {
  console.log('Mongoose connected to mongodb://localhost:27017/wpmdb');
});

mongoose.connection.on('error', function (err) {
  console.log('Mongoose connection error: ' + err);
});

// Import all your schema files here so they're registered
require('./locations'); // <-- this is correct
