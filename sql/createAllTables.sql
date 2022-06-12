CREATE TABLE IF NOT EXISTS Indicateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ord INT, /* TODO: Ask meaning to dad */
    idp INT, /* TODO: Ask meaning to dad */
    chk VARCHAR(255), /* TODO: Ask meaning to dad */
    typ SMALLINT, /* TODO: Ask meaning to dad */
    idRepNiv SMALLINT, /* TODO: Ask meaning to dad */
    idMct SMALLINT, /* TODO: Ask meaning to dad */
    libPere SMALLINT, /* TODO: Ask meaning to dad */
    famille VARCHAR(255),
    familleArchive VARCHAR(255),
    societe VARCHAR(255),
    presentationDuClient VARCHAR(1000),
    interetASuivreLeClient VARCHAR(1000),
    contraintesDuClient VARCHAR(1000),
    contactsPrivilegies VARCHAR(1000),
    principaleAction VARCHAR(1000),
    alertes VARCHAR(1000)
);

CREATE TABLE IF NOT EXISTS ContactsPartenaires(
    id INT AUTO_INCREMENT PRIMARY KEY,
    indicateurId INT,
    nom VARCHAR(255),
    prenom VARCHAR(255),
    fonction VARCHAR(255),
    direction VARCHAR(255),
    email NVARCHAR(320),
    telephoneMobile VARCHAR(255),
    telephoneFixe VARCHAR(255),
    probleme VARCHAR(255),
    FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
);

CREATE TABLE IF NOT EXISTS ContactsDsiDg(
    id INT AUTO_INCREMENT PRIMARY KEY,
    indicateurId INT,
    nom VARCHAR(255),
    prenom VARCHAR(255),
    fonction VARCHAR(255),
    direction VARCHAR(255),
    email NVARCHAR(320),
    telephoneMobile VARCHAR(255),
    telephoneFixe VARCHAR(255),
    probleme VARCHAR(255),
    FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
);

CREATE TABLE IF NOT EXISTS Utilisateurs(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255),
    prenom VARCHAR(255),
    identifiant VARCHAR(255),
    motDePasse VARCHAR(255),
    email VARCHAR(255),
    statut VARCHAR(255),
    rEmail VARCHAR(255)

);

CREATE TABLE IF NOT EXISTS NatureDeLaRencontre(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);