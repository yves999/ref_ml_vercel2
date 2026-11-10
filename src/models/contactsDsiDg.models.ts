export interface ContactDsiDg {
  nom: string;
  prenom: string;
  fonction: string;
  direction: string;
  email: string;
  abonnement: string;
  telephoneMobile: string;
  telephoneFixe: string;
  probleme: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}

export interface CreatedContactDsiDgOutput {
  createdContactId: number;
}

// Exclusively for the frontend
export interface ContactDsiDgOfTable extends ContactDsiDg {
  isInDatabase: boolean;
}

