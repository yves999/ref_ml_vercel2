CREATE TABLE IF NOT EXISTS indicateurs (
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
    alertes VARCHAR(1000),
    nomPieceJointe VARCHAR(1000)
);

CREATE TABLE IF NOT EXISTS contactsPartenaires(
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

CREATE TABLE IF NOT EXISTS contactsDsiDg(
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


-- CREATE TABLE IF NOT EXISTS suivi(
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     indicateurId INT,
--     dateRencontre DATE,
--     natureRencontre VARCHAR(255),
--     participants VARCHAR(1000),
--     participantsDgaSi VARCHAR(1000),
--     ordreJour VARCHAR(1000),
--     supportCompteRendu VARCHAR(1000),
--     prochaineRencontre VARCHAR(1000),
--     commentaires VARCHAR(1000),
--     dateDeb DATE,
--     dateFin DATE,
--     FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
-- );



CREATE TABLE IF NOT EXISTS suivi(
    id INT AUTO_INCREMENT PRIMARY KEY,
    indicateurId INT,
    date DATE,
    nature VARCHAR(255),
    participants VARCHAR(1000),
    participantsDSI VARCHAR(1000),
    nColibri VARCHAR(1000),
    commentaires VARCHAR(1000),
    FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
);




CREATE TABLE IF NOT EXISTS contratSigneClient(
    id INT AUTO_INCREMENT PRIMARY KEY,
    indicateurId INT,
    typeEngagement VARCHAR(255),
    conclu DATE,
    echeance DATE,
    documentContractuel VARCHAR(1000),
    FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
);

CREATE TABLE IF NOT EXISTS suiviActions(
    id INT AUTO_INCREMENT PRIMARY KEY,
    indicateurId INT,
    origine VARCHAR(255),
    descriptionPhenomene VARCHAR(255),
    actionProposee VARCHAR(255),
    responsable VARCHAR(255),
    etat VARCHAR(255),
    avancement VARCHAR(255),
    suiviAction VARCHAR(255),
    closLe DATE,
    datePriseAction DATE,
    echeanceInitiale DATE,
    echeanceActualisee DATE,
    porteSur VARCHAR(255),
    verificationEfficacite VARCHAR(255),
    FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
);


CREATE TABLE IF NOT EXISTS syntheseServices(
    id INT AUTO_INCREMENT PRIMARY KEY,
    indicateurId INT,
    flux VARCHAR(255),
    descriptionFlux VARCHAR(1000),
    typeEchange VARCHAR(255),
    aPreciser2 VARCHAR(255),
    frequenceEchange VARCHAR(255),
    aPreciser VARCHAR(255),
    sensEchange VARCHAR(255),
    circuitIncident VARCHAR(255),
    aPreciser3 VARCHAR(255),
    communicationDISI VARCHAR(255),
    nColibri VARCHAR(255),
    FOREIGN KEY (indicateurId) REFERENCES Indicateurs(id)
);

CREATE TABLE IF NOT EXISTS etat(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS frequence(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS typeEchange(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS sensEchanges(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS communicationDISI(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS utilisateurs(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255),
    prenom VARCHAR(255),
    identifiant VARCHAR(255),
    motDePasse VARCHAR(255),
    email VARCHAR(255),
    statut VARCHAR(255),
    rEmail VARCHAR(255)

);

CREATE TABLE IF NOT EXISTS natureDeLaRencontre(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS circuitIncident(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS commentaire(

    id INT AUTO_INCREMENT PRIMARY KEY,
    identifiant VARCHAR(255),
    dateIdentifiant DATE,
    heureIdentifiant TIME,
    nomIdentifiant VARCHAR(255),
    prenomIdentifiant VARCHAR(255),
    mailIdentifiant VARCHAR(255),
    commentaire VARCHAR(6000),
    nomPieceJointe VARCHAR(255),
    pieceJointe BLOB,
    famille VARCHAR(255),
    societe VARCHAR(255),
    identifiant2 VARCHAR(255),
    dateIdentifiant2 DATE,
    heureIdentifiant2 TIME,
    nomIdentifiant2 VARCHAR(255),
    prenomIdentifiant2 VARCHAR(255),
    mailIdentifiant2 VARCHAR(255),
    reponse VARCHAR(6000)  
   
);


CREATE TABLE IF NOT EXISTS commentairepj(
    id INT AUTO_INCREMENT PRIMARY KEY,
    idCommentaire INT,
    typeMimePieceJointe VARCHAR(255),
    nomPieceJointe VARCHAR(255),
    pieceJointe LONGBLOB,    
    FOREIGN KEY (idCommentaire) REFERENCES commentaire(id)
);



CREATE TABLE IF NOT EXISTS indicateurspj(
    id INT AUTO_INCREMENT PRIMARY KEY,
    idIndicateurs INT,
    typeMimePieceJointe VARCHAR(255),
    nomPieceJointe VARCHAR(255),
    pieceJointe LONGBLOB,    
    FOREIGN KEY (idIndicateurs) REFERENCES indicateurs(id)
);


CREATE TABLE IF NOT EXISTS array(
    id INT AUTO_INCREMENT PRIMARY KEY,
    ident int,
    name VARCHAR(255)
);



CREATE TABLE IF NOT EXISTS array2(
    id INT AUTO_INCREMENT PRIMARY KEY,
    ident int,
    name VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS arraymerge(
    id INT AUTO_INCREMENT PRIMARY KEY,
    ident int,
    name VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS sites(
    id INT AUTO_INCREMENT PRIMARY KEY,
    codeSitePhysique VARCHAR(255),
    codeUnite VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS ep(
    id INT AUTO_INCREMENT PRIMARY KEY,
    groupementFiltre VARCHAR(255),
    region VARCHAR(255),
    agence VARCHAR(255),
    nomenclature VARCHAR(255),
    idAgence VARCHAR(255),
    nDeSerie VARCHAR(255),
    modelePlayer VARCHAR(255),
    modeleEcran VARCHAR(255),
    nDeSerie2 VARCHAR(255)
);



CREATE TABLE IF NOT EXISTS epR(
    id INT AUTO_INCREMENT PRIMARY KEY,
    groupementFiltre VARCHAR(255),
    region VARCHAR(255),
    agence VARCHAR(255),
    nomenclature VARCHAR(255),
    idAgence VARCHAR(255),
    nDeSerie VARCHAR(255),
    modelePlayer VARCHAR(255),
    modeleEcran VARCHAR(255),
    nDeSerie2 VARCHAR(255),   
    codeSitePhysique VARCHAR(255)
);

-- listesRGC

CREATE TABLE IF NOT EXISTS listesRGC(
    id INT AUTO_INCREMENT PRIMARY KEY,
    codeOrganisme INT,
    typeEntite VARCHAR(255),
    region VARCHAR(255),
    nomPrenomRGC VARCHAR(255),
    mailRGC VARCHAR(255)
);

-- nomstructure

CREATE TABLE IF NOT EXISTS nomstructure(
    id INT AUTO_INCREMENT PRIMARY KEY,
    region VARCHAR(255),
    nomStructure VARCHAR(255),
    typeEntite VARCHAR(255),
    codeOrganisme INT
);

-- listesRGCnomstructure

CREATE TABLE IF NOT EXISTS listesRGCnomstructure(
    id INT AUTO_INCREMENT PRIMARY KEY,
    codeOrganisme INT,
    typeEntite VARCHAR(255),
    region VARCHAR(255),
    nomPrenomRGC VARCHAR(255),
    mailRGC VARCHAR(255),
    nomStructure VARCHAR(255)
);


-- historique

CREATE TABLE IF NOT EXISTS historique(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nomUtilisateur     VARCHAR(255),
    prenomUtilisateur  VARCHAR(255),
    identifiant        VARCHAR(255),
    dateUtilisateur    DATE,
    tempsUtilisateur   TIME    
);



-- historiquePage

CREATE TABLE IF NOT EXISTS historiquePage(
    id INT AUTO_INCREMENT PRIMARY KEY,
    page               VARCHAR(255),    
    dateUtilisateur    DATE,
    tempsUtilisateur   TIME    
);

-- journalLog

CREATE TABLE IF NOT EXISTS journalLog(
    id INT AUTO_INCREMENT PRIMARY KEY,
    log               VARCHAR(400) 
);












