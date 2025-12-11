const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS with custom configuration
// You can modify these options to test different CORS scenarios
const corsOptions = {
    origin: '*', // Allow all origins - change to specific domain if needed
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Length', 'X-Custom-Header'],
    credentials: true,
    maxAge: 86400, // 24 hours
};

app.use(cors(corsOptions));

// Custom middleware to add additional headers for testing
app.use((req, res, next) => {
    // Add custom headers here for testing
    res.setHeader('X-Custom-Header', 'TestValue');
    res.setHeader('X-Server-Time', new Date().toISOString());
    res.setHeader('Access - Control - Allow - Private - Network', true);

    console.log(`${req.method} ${req.url}`);
    next();
});

// Root endpoint - serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Test API endpoint to check CORS
app.get('/api/test', (req, res) => {
    res.json({
        message: 'CORS test successful',
        timestamp: new Date().toISOString(),
        headers: req.headers,
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`CORS enabled with origin: ${corsOptions.origin}`);
    console.log('Press Ctrl+C to stop');
});
