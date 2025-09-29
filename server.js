import express from 'express';
import { connectToDatabase } from './config/db.js';
import urlRouter from './routes/urlRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', urlRouter);

app.get('/', (req, res) => {
    res.send("<h1>Welcome to URL Shortner</h1>");
});

app.listen(PORT, () => {
    connectToDatabase();
    console.log(`Server is running on port ${PORT}`);
});
