export interface ContactPartenaire {
  nom: string;
  prenom: string;
  fonction: string;
  direction: string;
  email: string;
  envoiCommunication: string;
  telephoneMobile: string;
  telephoneFixe: string;
  probleme: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}

export interface CreatedContactPartenaireOutput {
  createdContactId: number;
}

// Exclusively for the frontend
export interface ContactPartenaireOfTable extends ContactPartenaire {
  isInDatabase: boolean;
}


