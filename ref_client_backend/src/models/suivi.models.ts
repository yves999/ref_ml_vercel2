export interface SuiviInfomation {
  date: string;
  nature: string;
  participants: string;
  participantsDSI: string;
  commentaires: string;
  nColibri: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}






export interface CreatedSuiviOutput {
  createdSuiviId: number;
}

// Exclusively for the frontend
export interface SuiviOfTable extends SuiviInfomation {
  isInDatabase: boolean;
}
