import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express, { Express } from 'express';
import { contactsDsiDgRoutes } from './routes/contactsDsiDg.routes';
import { contactsPartenairesRoutes } from './routes/contactsPartenaires.routes';
import { societesRoutes } from './routes/societes.routes';
import { partenairesRoutes } from './routes/partenaires.routes';
import { identifiantsRoutes } from './routes/identifiants.routes';
import { natureDeLaRencontreRoutes } from './routes/natureDeLaRencontre.routes';
import { declarerContratsRoutes } from './routes/declarerContrats.routes';
import { suiviRoutes } from './routes/suivi.routes';
import { contratSigneClientRoutes } from './routes/contratSigneClient.routes';
import { suiviActionsRoutes } from './routes/suiviActions.routes';
import { suiviActions2Routes } from './routes/suiviActions2.routes';
import { syntheseServicesRoutes } from './routes/syntheseServices.routes';
import { rechercheRoutes } from './routes/recherche.routes';
import { utilisateursRoutes } from './routes/utilisateurs.routes';
import { menuRoutes } from './routes/menu.routes';
import { rechercheFicheSyntheseServicesRoutes } from './routes/rechercheFicheSyntheseServices.routes';
import { rechercheFicheContactsPartenairesRoutes } from './routes/rechercheFicheContactsPartenaires.routes';
import { rechercheFicheContactsDsiDgRoutes } from './routes/rechercheFicheContactsDsiDg.routes';
import { rechercheFicheContratsSignesRoutes } from './routes/rechercheFicheContratsSignes.routes';
import { rechercheFichePartenaireRoutes } from './routes/rechercheFichePartenaire.routes';
import { rechercheFicheSuiviRoutes } from './routes/rechercheFicheSuivi.routes';
import { rechercheFicheActionRoutes } from './routes/rechercheFicheAction.routes';
import { rechercheFichePersonnaliseeRoutes } from './routes/rechercheFichePersonnalisee.routes';
import { modificationMotPasseRoutes } from './routes/modificationMotPasse.routes';
import { modificationMotPasse3Routes } from './routes/modificationMotPasse3.routes';
import { modificationMotPasse4Routes } from './routes/modificationMotPasse4.routes';
import { commentaireRoutes } from './routes/commentaire.routes';
import { commentaire2Routes } from './routes/commentaire2.routes';
import { commentaire3Routes } from './routes/commentaire3.routes';
import { exportDonneesContratRoutes } from './routes/exportDonneesContrat.routes';
import { exportDonneesIndicateurRoutes } from './routes/exportDonneesIndicateur.routes';
import { exportDonneesContactsPartenairesRoutes } from './routes/exportDonneesContactsPartenaires.routes';
import { exportDonneesContactsDsiDgRoutes } from './routes/exportDonneesContactsDsiDg.routes';
import { exportDonneesSuiviRoutes } from './routes/exportDonneesSuivi.routes';
import { exportDonneesSuiviActionsRoutes } from './routes/exportDonneesSuiviActions.routes';
import { exportDonneesSyntheseServicesRoutes } from './routes/exportDonneesSyntheseServices.routes';
import { operationExcelRoutes } from './routes/operationExcel.routes';
import { operationExcel3Routes } from './routes/operationExcel3.routes';
import { loginRoutes } from './routes/login.routes';
import { operationExcel5Routes } from './routes/operationExcel5.routes';
import { accederRefContratRoutes } from './routes/accederRefContrat.routes';
import { histogramme2Routes } from './routes/histogramme2.routes';
import { histogramme3Routes } from './routes/histogramme3.routes';
import { journallogRoutes } from './routes/journal-log.routes';






dotenv.config();

const app: Express = express();


// const BACKEND_PORT: string | undefined = process.env.BACKEND_PORT;
// const FRONTEND_ADDRESS: string | undefined = process.env.FRONTEND_ADDRESS;
// const FRONTEND_PORT: string | undefined = process.env.FRONTEND_PORT;

// const BACKEND_PORT = process.env.PORT || process.env.BACKEND_PORT || 8000;

const BACKEND_PORT = process.env.PORT || process.env.BACKEND_PORT || 8000;

const FRONTEND_ADDRESS: string | undefined = process.env.FRONTEND_ADDRESS;
const FRONTEND_PORT: string | undefined = process.env.FRONTEND_PORT;



// Authorize the frontend to send requests to the backend

// app.use(cors({ origin: `http://${FRONTEND_ADDRESS}:${FRONTEND_PORT}` }));


// app.use(cors({
//   origin: process.env.VERCEL
//     ? true
//     : `http://${FRONTEND_ADDRESS}:${FRONTEND_PORT}`
// }));


// Configuration CORS
if (process.env.VERCEL) {
  app.use(cors());
} else {
  app.use(cors({
    origin: `http://${FRONTEND_ADDRESS}:${FRONTEND_PORT}`
  }));
}





// Parse application/x-www-form-urlencoded

app.use(bodyParser.urlencoded({ extended: false }));
// Parse application/json
app.use(bodyParser.json());

// App routes
app.use('/backend/contactsPartenaires', contactsPartenairesRoutes );
app.use('/backend/contactsDsiDg', contactsDsiDgRoutes );
app.use('/backend/natureDeLaRencontre', natureDeLaRencontreRoutes);
app.use('/backend/declarerContrats', declarerContratsRoutes );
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
app.use('/backend/rechercheFicheContactsPartenaires',rechercheFicheContactsPartenairesRoutes );
app.use('/backend/rechercheFicheContactsDsiDg',rechercheFicheContactsDsiDgRoutes );
app.use('/backend/rechercheFicheContratsSignes',rechercheFicheContratsSignesRoutes );
app.use('/backend/rechercheFichePartenaire',rechercheFichePartenaireRoutes );
app.use('/backend/rechercheFicheSuivi',rechercheFicheSuiviRoutes );
app.use('/backend/rechercheFicheAction',rechercheFicheActionRoutes );
app.use('/backend/rechercheFichePersonnalisee',rechercheFichePersonnaliseeRoutes );
app.use('/backend/modificationMotPasse',modificationMotPasseRoutes );
app.use('/backend/modificationMotPasse3',modificationMotPasse3Routes );
app.use('/backend/commentaire',commentaireRoutes );
app.use('/backend/commentaire2',commentaire2Routes );
app.use('/backend/commentaire3',commentaire3Routes );
app.use('/backend/menu', menuRoutes );
app.use('/backend/exportDonneesContrat', exportDonneesContratRoutes );
app.use('/backend/exportDonneesIndicateur', exportDonneesIndicateurRoutes );
app.use('/backend/exportDonneesContactsPartenaires', exportDonneesContactsPartenairesRoutes);
app.use('/backend/exportDonneesContactsDsiDg', exportDonneesContactsDsiDgRoutes);
app.use('/backend/exportDonneesSuivi', exportDonneesSuiviRoutes);
app.use('/backend/exportDonneesSuiviActions', exportDonneesSuiviActionsRoutes);
app.use('/backend/exportDonneesSyntheseServices', exportDonneesSyntheseServicesRoutes);
app.use('/backend/operationExcel', operationExcelRoutes);
app.use('/backend/operationExcel3', operationExcel3Routes);
app.use('/backend/login', loginRoutes);
app.use('/backend/operationExcel5', operationExcel5Routes);
app.use('/backend/accederRefContrat', accederRefContratRoutes);
app.use('/backend/histogramme2', histogramme2Routes );
app.use('/backend/histogramme3', histogramme3Routes );
app.use('/backend/journal-log', journallogRoutes );




if (!process.env.VERCEL) {
  app.listen(BACKEND_PORT, () => {
    console.log(
      `[server]: ref_client_backend is running on port ${BACKEND_PORT}`
    );
  });
}

export default app;




// app.listen(BACKEND_PORT, () => {
//   console.log(`[server]: ref_client_backend is running on port ${BACKEND_PORT}`
//   );
// });

