-- Not checking foreign keys before droping
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS ContactsPartenaires;
DROP TABLE IF EXISTS ContactsPartenaires;
DROP TABLE IF EXISTS Indicateurs;
DROP TABLE IF EXISTS Utilisateurs;
DROP TABLE IF EXISTS NatureDeLaRencontre;


-- Reseting the foreign key check
SET FOREIGN_KEY_CHECKS = 1;
