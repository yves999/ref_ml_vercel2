
export interface SuiviActionsInfomation {
  origine: string;
  descriptionPhenomene: string;
  actionProposee: string;
  responsable: string;
  etat: string;
  avancement: string;
  suiviAction: string;
  closLe: string;
  datePriseAction: string;
  echeanceInitiale: string;
  echeanceActualisee: string;
  porteSur: string;
  verificationEfficacite: string;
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


