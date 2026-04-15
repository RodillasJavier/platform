/**
 * Entry point for the app
 */

import 'dotenv/config';
import express from 'express'; // Web server framework
import cors from 'cors'; // Cross origin resource sharing
import morgan from 'morgan'; // HTTP request logger
import mongoose from 'mongoose'; // Object Data Modeling for mongoDB
import router from './router'; // Routing

// initialize
const app = express();

// enable/disable cross origin resource sharing if necessary
app.use(cors());

// enable/disable http request logging
app.use(morgan('dev'));

// enable json message body for posting data to API
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // To parse the incoming requests with JSON payloads

// NOTE: additional init stuff should go before hitting the routing
// To enable routing b/w URLs so that a client can use the API
app.use('/api', router);

// default index route
app.get('/', (req, res) => {
  res.send('hi');
});

// START THE SERVER
// =============================================================================
async function startServer() {
  try {
    /* Connect Database */
    // Specifies how to connect to the mongo database
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost/api';
    // Await our call to connect to the database
    await mongoose.connect(mongoURI);
    console.log(`Mongoose connected to: ${mongoURI}`);

    /* Start server by listening on some local port */
    const port = process.env.PORT || 9090;
    app.listen(port);
    console.log(`Listening on port ${port}`);
  } catch (error) {
    console.error(error);
  }
}

startServer();
