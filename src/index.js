const express = require('express');
const app = express();

app.use('/', (req, res) => {
    res.json({ message: 'Hello from CICD!', version: '1.0.0' });
});

app.use('/health', (req, res) => {
    res.json({ status: 'healthy' });
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log('start listening ' + PORT);
})