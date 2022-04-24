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
}

// Exclusively for the frontend
interface ContactOfTable extends Contact {
  isInDatabase: boolean;
}
