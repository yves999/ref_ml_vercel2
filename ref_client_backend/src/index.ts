import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express, { Express } from 'express';
import { contactsDsiDgRoutes } from './routes/contactsDsiDg.routes';
import { contactsPartenairesRoutes } from './routes/contactsPartenaires.routes';
import { societesRoutes } from './routes/societes.routes';
import { partenairesRoutes } from './routes/partenaires.routes';
import { identifiantsRoutes } from './routes/identifiants.routes';
<<<<<<< HEAD
import { natureDeLaRencontreRoutes } from './routes/natureDeLaRencontre.routes';
import { identicateursRoutes } from './routes/identicateurs.routes';
import { suiviRoutes } from './routes/suivi.routes';
import { contratSigneClientRoutes } from './routes/contratSigneClient.routes';
import { suiviActionsRoutes } from './routes/suiviActions.routes';
import { suiviActions2Routes } from './routes/suiviActions2.routes';
import { syntheseServicesRoutes } from './routes/syntheseServices.routes';
import { rechercheRoutes } from './routes/recherche.routes';
import { utilisateursRoutes } from './routes/utilisateurs.routes';
import { menuRoutes } from './routes/menu.routes';
import { rechercheFicheSyntheseServicesRoutes } from './routes/rechercheFicheSyntheseServices';

=======
>>>>>>> backup

dotenv.config();

const app: Express = express();
const BACKEND_PORT: string | undefined = process.env.BACKEND_PORT;
const FRONTEND_ADDRESS: string | undefined = process.env.FRONTEND_ADDRESS;
const FRONTEND_PORT: string | undefined = process.env.FRONTEND_PORT;

// Authorize the frontend to send requests to the backend
app.use(cors({ origin: `http://${FRONTEND_ADDRESS}:${FRONTEND_PORT}` }));
// Parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));
// Parse application/json
app.use(bodyParser.json());

// App routes
<<<<<<< HEAD
app.use('/backend/contactsPartenaires', contactsPartenairesRoutes );
app.use('/backend/contactsDsiDg', contactsDsiDgRoutes );
app.use('/backend/natureDeLaRencontre', natureDeLaRencontreRoutes);
app.use('/backend/identicateurs', identicateursRoutes );
app.use('/backend/identifiants', identifiantsRoutes );
app.use('/backend/partenaires', partenairesRoutes );
app.use('/backend/societes', societesRoutes );
app.use('/backend/recherche',rechercheRoutes );
app.use('/backend/suivi', suiviRoutes );
app.use('/backend/contratSigneClient', contratSigneClientRoutes );
app.use('/backend/suiviActions', suiviActionsRoutes );
app.use('/backend/suiviActions2', suiviActions2Routes );
app.use('/backend/syntheseServices', syntheseServicesRoutes );
app.use('/backend/utilisateurs', utilisateursRoutes );
app.use('/backend/rechercheFicheSyntheseServices',rechercheFicheSyntheseServicesRoutes );
app.use('/backend/menu', menuRoutes );

=======
app.use('/identifiants', identifiantsRoutes );
app.use('/societes', societesRoutes );
app.use('/partenaires', partenairesRoutes );
app.use('/contactsPartenaires', contactsPartenairesRoutes );
app.use('/contactsDsiDg', contactsDsiDgRoutes );
>>>>>>> backup

app.listen(BACKEND_PORT, () => {
  console.log(`[server]: ref_client_backend is running on port ${BACKEND_PORT}`
  );
});
