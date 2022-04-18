import cors from 'cors';
import express, { Express } from 'express';
import dotenv from 'dotenv';

import { referentielRoutes } from './referentielRoutes';

dotenv.config();

const app: Express = express();
const PORT: string | undefined = process.env.BACKEND_PORT;

app.use(cors());

app.use('/referentiel', referentielRoutes);

app.listen(PORT, () => {
  console.log(`[server]: ref_client_backend is running on port ${PORT}`
  );
});
