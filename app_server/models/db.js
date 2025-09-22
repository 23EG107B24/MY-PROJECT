// db.js
const mongoose = require('mongoose');
require('./locations');
//const dbURI = 'mongodb+srv://msrikruthi24:5buFgfhXaUxfud4D@cluster0.su5hiy1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

const mongoUri = 'mongodb://atlas-sql-68d0fcbc1e67792a5edbe8e8-cakmil.a.query.mongodb.net/sample_mflix?ssl=true&authSource=admin';

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${mongoUri}`);
});
mongoose.connection.on('error', err => {
  console.log(`Mongoose connection error: ${err}`);
});
mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown function
const gracefulShutdown = (msg, callback) => {
  mongoose.connection.close(() => {
    console.log(`Mongoose disconnected through ${msg}`);
    callback();
  });
};

// For nodemon restarts
process.once('SIGUSR2', () => {
  gracefulShutdown('nodemon restart', () => {
    process.kill(process.pid, 'SIGUSR2');
  });
});

// For app termination
process.on('SIGINT', () => {
  gracefulShutdown('app termination', () => {
    process.exit(0);
  });
});

// For Heroku app termination
process.on('SIGTERM', () => {
  gracefulShutdown('Heroku app shutdown', () => {
    process.exit(0);
  });
});


// Export mongoose (optional, in case you want to require it elsewhere)
module.exports = mongoose;
