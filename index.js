import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import ordersRoutes from './routes/ordersRoutes.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', ordersRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});