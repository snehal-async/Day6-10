const dotenv = require('dotenv');
const app = require('./app');
const { testConnection } = require('./config/db');

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    const dbTime = await testConnection();
    console.log(`PostgreSQL connected successfully (${dbTime})`);
  } catch (error) {
    console.error('PostgreSQL connection failed on startup:', error.message);
    console.error('Check your .env credentials and ensure PostgreSQL is running.');
  }

  app.listen(PORT, () => {
    console.log(`Roamly Day 10 API running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = startServer;
