require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;

async function startServer() {
  const primaryUri = process.env.MONGO_URI;
  const fallbackUri = process.env.MONGO_URI_FALLBACK;

  try {
    await connectDB(primaryUri);
  } catch (err) {
    if (!fallbackUri) {
      throw err;
    }
    console.warn('Primary MongoDB connection failed, trying fallback URI:', err.message);
    await connectDB(fallbackUri);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});