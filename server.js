const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/api/translate', (req, res) => {
    const text = req.query.text || "Hello";
    res.json({
        original: text,
        translated: text + " (translated)"
    });
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});