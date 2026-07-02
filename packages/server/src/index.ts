import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import personaRoutes from './routes/persona.routes.js';
import terrenoRoutes from './routes/terreno.routes.js';
import propiedadRoutes from './routes/propiedad.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/personas', personaRoutes);
app.use('/api/terrenos', terrenoRoutes);
app.use('/api/propiedades', propiedadRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
