const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Import modular route handlers
const authRoutes = require('./routes/auth.routes');
const projectRoutes = require('./routes/project.routes');
const dprRoutes = require('./routes/dpr.routes');

const app = express();

/**
 * Standard Middleware Configuration
 * - CORS: Enables cross-origin requests for frontend integration
 * - JSON/Urlencoded: Parses incoming request bodies
 */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve logo
app.get('/logo.png', (req, res) => {
  res.sendFile(require('path').join(__dirname, '../logo.png'));
});

/**
 * Request Logging (Development Only)
 * Helps track API usage during local testing without bloating production logs
 */
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });
}

// Root landing page for AeroSite
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AeroSite | Construction Management API</title>
        <style>
            :root { --primary: #002D5B; --accent: #FF6B00; --bg: #f8fafc; }
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: var(--bg); display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; color: #334155; }
            .card { background: white; padding: 3rem; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); text-align: center; max-width: 450px; border-top: 5px solid var(--accent); }
            .header-logo { display: flex; align-items: center; justify-content: center; gap: 15px; margin-bottom: 2rem; }
            .header-logo img { width: 60px; height: 60px; object-fit: contain; }
            .header-logo span { color: var(--primary); font-size: 2.2rem; font-weight: 800; letter-spacing: -1px; }
            p { opacity: 0.8; line-height: 1.6; }
            .badge { background: #e2e8f0; padding: 5px 15px; border-radius: 20px; font-size: 0.75rem; font-weight: bold; color: var(--primary); text-transform: uppercase; letter-spacing: 1px; }
            .status { margin-top: 2rem; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; font-size: 0.9rem; }
            .dot { height: 10px; width: 10px; background: #22c55e; border-radius: 50%; display: inline-block; animation: pulse 2s infinite; }
            @keyframes pulse { 0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); } 70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); } 100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); } }
            .links { margin-top: 2rem; border-top: 1px solid #f1f5f9; padding-top: 20px; display: flex; justify-content: space-around; }
            .links a { color: var(--primary); text-decoration: none; font-size: 0.8rem; font-weight: bold; }
            .links a:hover { color: var(--accent); }
            .test-section { margin-top: 2rem; background: #f1f5f9; padding: 1.5rem; border-radius: 12px; text-align: left; }
            .test-section h3 { margin: 0 0 1rem; font-size: 1rem; color: var(--primary); }
            .form-group { display: flex; flex-direction: column; gap: 10px; }
            input { padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; }
            button { background: var(--primary); color: white; border: none; padding: 12px; border-radius: 6px; font-weight: bold; cursor: pointer; transition: 0.3s; }
            button:hover { background: var(--accent); }
            .result { margin-top: 10px; font-size: 0.8rem; padding: 10px; border-radius: 6px; display: none; }
            .result.success { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
            .result.error { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
        </style>
    </head>
    <body>
        <div class="card">
            <div class="header-logo">
                <img src="/logo.png" alt="AeroSite Logo">
                <span>AeroSite</span>
            </div>
            <span class="badge">AeroSite Backend Console</span>
            <p>High-efficiency construction management & DPR reporting system.</p>
            
            <div class="status"><span class="dot"></span> API is Active</div>

            <div class="test-section">
                <h3>Try it Now (Quick Register)</h3>
                <div class="form-group">
                    <input type="text" id="testName" placeholder="Full Name" value="Test User">
                    <input type="email" id="testEmail" placeholder="Any email (e.g. hello@world.com)">
                    <button onclick="quickRegister()">Register Account</button>
                    <div id="result" class="result">Request Result will appear here...</div>
                </div>
            </div>

            <div class="links">
                <a href="/health">Health Status</a>
                <a href="/api/projects">Projects List</a>
                <a href="/api/auth/register">Registration API</a>
            </div>
        </div>

        <script>
            async function quickRegister() {
                const name = document.getElementById('testName').value;
                const email = document.getElementById('testEmail').value;
                const resultDiv = document.getElementById('result');
                
                if (!email) { alert('Please enter an email'); return; }
                
                resultDiv.innerHTML = "Sending request...";
                resultDiv.style.display = "block";
                
                try {
                    const response = await fetch('/api/auth/register', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            name: name,
                            email: email,
                            phone: '1234567890',
                            password: 'password123',
                            role: 'worker'
                        })
                    });
                    
                    const data = await response.json();
                    resultDiv.className = data.success ? "result success" : "result error";
                    resultDiv.innerHTML = \`Result: \${data.message}\`;
                } catch (err) {
                    resultDiv.className = "result error";
                    resultDiv.innerHTML = "Error: Could not connect to API. Is the server running?";
                }
            }
        </script>
    </body>
    </html>
  `);
});

// Basic health check to verify server availability
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy', timestamp: new Date() });
});

/**
 * API Route Definitions
 * Separated by domain to maintain clean modular architecture
 */
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/projects/:id/dpr', dprRoutes);

// Catch-all 404 handler for non-existent endpoints
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

/**
 * Centralized Error Handler
 * Must be registered last to catch errors from routes and other middleware
 */
app.use(errorHandler);

module.exports = app;
