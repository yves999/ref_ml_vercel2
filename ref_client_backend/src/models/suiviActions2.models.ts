
export interface SuiviActionsInfomation {
  flux: string;
  descriptionFlux: string;
  typeEchange: string;
  aPreciser2: string;
  frequenceEchange: string;
  aPreciser: string;
  sensEchange: string;
  circuitIncident: string;
  aPreciser3: string;
  communicationDISI: string;
  nColibri: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}


export interface CreatedSuiviActionsOutput {
  createdSuiviActionsId: number;
}



// Exclusively for the frontend
export interface SuiviActionsOfTable extends SuiviActionsInfomation {
  isInDatabase: boolean;
}


// export interface SuiviActionsInfomation {
//   origine: string;
//   descriptionPhenomene: string;
//   actionProposee: string;
//   responsable: string;
//   etat: string;
//   avancement: string;
//   suiviAction: string;
//   closLe: string;
//   datePriseAction: string;
//   echeanceInitiale: string;
//   echeanceActualisee: string;
//   porteSur: string;
//   verificationEfficacite: string;
//   id: number;
//   indicateurId: number;
//   [key: string]: any;
// }


// export interface CreatedSuiviActionsOutput {
//   createdSuiviActionsId: number;
// }



// // Exclusively for the frontend
// export interface SuiviActionsOfTable extends SuiviActionsInfomation {
//   isInDatabase: boolean;
// }