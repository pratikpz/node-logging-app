const express = require('express');
const logger = require('./logger');

const app = express();
const PORT = 3000;

// middleware to log every request
app.use((req, res, next) => {
    logger.info('incoming_request', {
        method: req.method,
        url: req.url,
        time: new Date().toISOString()
    });
    next();
});

// APIs

app.get('/', (req, res) => {
    logger.info('root_hit');
    res.json({ message: 'Welcome API' });
});

app.get('/health', (req, res) => {
    logger.info('health_check');
    res.json({ status: 'OK' });
});

app.get('/users', (req, res) => {
    logger.info('get_users');
    res.json([
        { id: 1, name: 'Pratik' },
        { id: 2, name: 'User2' }
    ]);
});

app.get('/orders', (req, res) => {
    logger.info('get_orders');
    res.json([
        { id: 101, item: 'Laptop' },
        { id: 102, item: 'Phone' }
    ]);
});

app.get('/error', (req, res) => {
    logger.error('manual_error_triggered');
    res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => {
    logger.info(`server_started on port ${PORT}`);
});
