-- INSERT INTO suivi
--     (
--         indicateurId,
--         dateRencontre,
--         natureRencontre,
--         participants,
--         participantsDgaSi,
--         ordreJour,
--         supportCompteRendu,
--         prochaineRencontre,
--         commentaires,
--         dateDeb,
--         dateFin
--     )
--  VALUES
--     (
--         1,
--         '2015-03-15',
--         'Rencontre client',
--         'CNAF, ACOSS, FEPEM, CIRTIL, …',
--         'P.Contet, Guratti A.',
--         'Comité de service',
--         'Retours OCR sur la Convention',
--         '295112',
--         'Etat des lieux SI - prochain point fin Mai',
--         '2000-09-14',
--         '2021-09-12'
--     );


INSERT INTO suivi
    (
        indicateurId,
        date,
        nature,
        participants,
        participantsDSI,
        nColibri,
        commentaires
    )
    VALUES
    (
        1,
        '2015-03-15',
        'Rencontre client',
        'CNAF, ACOSS, FEPEM, CIRTIL, …',
        'P.Contet, Guratti A.',
        '295112',
        'Etat des lieux SI - prochain point fin Mai'
    );

