import cors from 'cors';
import dotenv from 'dotenv';
import express, { Express } from 'express';
import { contactsRoutes } from './routes/contacts.routes';
import { societesRoutes } from './routes/societes.routes';

dotenv.config();

const app: Express = express();
const PORT: string | undefined = process.env.BACKEND_PORT;

app.use(cors());

app.use('/societes', societesRoutes );
app.use('/contacts', contactsRoutes );

app.listen(PORT, () => {
  console.log(`[server]: ref_client_backend is running on port ${PORT}`
  );
});
