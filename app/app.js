const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/submit', (req, res) => {
    const { name, email, exam } = req.body;
    res.send(`Application received from ${name} for ${exam}`);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});