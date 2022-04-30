export interface Contact {
  nom: string;
  prenom: string;
  fonction: string;
  direction: string;
  email: string;
  telephoneMobile: string;
  telephoneFixe: string;
  probleme: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}

export interface CreatedContactOutput {
  createdContactId: number;
}

// Exclusively for the frontend
export interface ContactOfTable extends Contact {
  isInDatabase: boolean;
}
