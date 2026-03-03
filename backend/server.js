const express = require('express');
const db = require('./api/config/db');
const app = express();
const PORT = 8000;

// user routes
const userRoutes = require('./api/routes/userRoutes');
app.use(express.json());
app.use('/api/users', userRoutes);

// category routes
const categoryRoutes = require('./api/routes/categoryRoutes');
app.use('/api/categories', categoryRoutes);

// expenses routes
const expensesRoutes = require('./api/routes/expensesRoutes');
app.use('/api/expenses', expensesRoutes);

// db connection
db.connect()
    .then(obj => {
        console.log("DB Connected");
        obj.done(); 
    })
    .catch(error => console.log("DB Error:", error.message));


// connection 
app.listen(PORT, (error) => {
    if (!error) {
        console.log(`Server is successfully running. Listening on port ${PORT}`);
    }
    else {
        console.log('An error has occured. The server cannot start.', error)
    }
})