const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const connectDb = require('./config/dbConnection');
const dotenv = require('dotenv').config();

const app = express();
connectDb();

const port = process.env.PORT || 5000;

// app.get('/', (req, res) => {
//   //res.send('Hello World!');
//   //res.json({ message: 'Hello World!' });
//   res.status(200(json({ message: 'Hello World!' })));
// });

app.use(express.json());
app.use("/api/contacts", require("./routes/contactRoutes"));   // middleware for contact routes
app.use("/api/users", require("./routes/userRoutes")); 
app.use(errorHandler);


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}
);