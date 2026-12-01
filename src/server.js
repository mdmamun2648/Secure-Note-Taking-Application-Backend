
require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const PORT = Number(process.env.PORT) || 3000;

if (!MONGODB_URI || !JWT_SECRET) {
  console.error('MONGODB_URI and JWT_SECRET must be set (see .env.example)');
  process.exit(1);
}

(async () => {
  await mongoose.connect(MONGODB_URI);
  await mongoose.syncIndexes();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
