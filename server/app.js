import express from 'express';
import db from './db/db-connection.js';
import userRoute from './routes/userRoutes.js';
import verifyToken from './middleware/verifyToken.js';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const port = 5000;

app.use(cors());

app.use(express.json());
app.get('/', (_, res) => res.send('Expense Server is live'));
app.use('/api/user', userRoute);

db.sync()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is running at port: ${port}`)
        })
    }).catch((error) => {
        console.log('Server connection break. Error :', error.message);
    })

export default app;