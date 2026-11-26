const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
//middleware
app.use(cors({
    origin: 'http://localhost:5500', // Allow requests from this origin
}))

app.use(express.json());

//contact form API
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;

    //server-side validation
    if (!name || !email || !subject || !message) {
        return res.status(400).json(
            {
                success: false,
                message: 'All fields are required' });
    }

//display the received data in terminal
    console.log(req.body);
    res.json({
        success: true,
        message: 'Form submitted successfully'
    });
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
