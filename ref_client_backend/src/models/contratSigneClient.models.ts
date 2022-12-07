
export interface ContratSigneClientInfomation {
  typeEngagement: string;
  conclu: string;
  echeance: string;
  documentContractuel: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}



export interface CreatedContratSigneClientOutput {
  createdContratSigneClientId: number;
}


// Exclusively for the frontend
export interface ContratSigneClientOfTable extends ContratSigneClientInfomation {
  isInDatabase: boolean;
}


