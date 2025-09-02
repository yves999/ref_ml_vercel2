-- Not checking foreign keys before droping
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS contactsDsiDg;
DROP TABLE IF EXISTS contactsPartenaires;
DROP TABLE IF EXISTS indicateurs;
DROP TABLE IF EXISTS utilisateurs;
DROP TABLE IF EXISTS natureDeLaRencontre;
DROP TABLE IF EXISTS contratSigneClient;
DROP TABLE IF EXISTS contratSigneClient;
DROP TABLE IF EXISTS suivi;
DROP TABLE IF EXISTS suiviActions;
DROP TABLE IF EXISTS syntheseServices;
DROP TABLE IF EXISTS typeEchange;
DROP TABLE IF EXISTS sensEchanges;
DROP TABLE IF EXISTS communicationDISI;
DROP TABLE IF EXISTS etat;
DROP TABLE IF EXISTS frequence;
DROP TABLE IF EXISTS commentaire;
DROP TABLE IF EXISTS historique;

-- Reseting the foreign key check  historique
SET FOREIGN_KEY_CHECKS = 1;
