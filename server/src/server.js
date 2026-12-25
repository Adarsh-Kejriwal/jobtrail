import mongoose from 'mongoose';
import app from './app.js';

const { MONGODB_URI, PORT = 5000 } = process.env;

try {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (error) {
  console.error('Could not connect to MongoDB:', error.message);
  process.exit(1);
}
