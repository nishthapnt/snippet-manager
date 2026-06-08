import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import snippetRoutes from './routes/snippetRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json()); //convert json into javascript objects 
app.use(cors(
  {
    origin: process.env.CLIENT_URL
  }
));

//register routes
app.use('/api/auth', authRoutes);
app.use('/api/snippets', snippetRoutes);  

//root route to check if server is running
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});