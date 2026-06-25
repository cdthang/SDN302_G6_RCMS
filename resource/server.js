const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const accountRoutes = require('./src/routes/accountRoutes');
const profileRoutes = require('./src/routes/profileRoutes');
const reportRoutes = require('./src/routes/reportRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', async(req, res)=>{
    try {
        res.send({message: 'Welcome to Practical Exam!'});
    } catch (error) {
        res.send({error: error.message});
    }
});

app.use('/api', accountRoutes);
app.use('/api', profileRoutes);
app.use('/api', reportRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
