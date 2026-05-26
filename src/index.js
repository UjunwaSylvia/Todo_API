import express from 'express';
import { configDotenv } from 'dotenv';
import connectDB from './config/db.js';

configDotenv();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true}))

app.get('/', (req, res) => {
  res.json({ message: 'Hello World!' });
});

if(process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 8080;
  const startServer = async() => {
    try {
      await connectDB();
      app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
});
    } catch (error) {
      console.error('Failed to Start Server:', error.message);
      process.exit(1);
    }
  };

  startServer();
}

export default app;
