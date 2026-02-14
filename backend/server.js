import express from 'express';
import cors from 'cors';
import maarsRoutes from './routes/maars.js';
import { addData, planPath } from './data/maars.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/maars', maarsRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'MAARS API' }));

addData({ type: 'spectrum' });
planPath({ x: 15, y: 15 });

app.listen(process.env.PORT || 3005, () => console.log('🤖 MAARS API :3005'));
