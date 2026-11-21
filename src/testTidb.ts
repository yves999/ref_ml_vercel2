import { tidb } from './tidbConnection';

console.log('[TEST] Vérification de TiDB...');

tidb.query(
  `SELECT
      1 AS connexion,
      DATABASE() AS base,
      CURRENT_TIMESTAMP() AS dateServeur`,
  (error, results) => {

    if (error) {
      console.error('[TEST] Erreur SQL TiDB:', error);
    } else {
      console.log('[TEST] Requête SQL réussie !');
      console.table(results);
    }

    tidb.end(endError => {
      if (endError) {
        console.error('[TEST] Erreur fermeture:', endError);
      } else {
        console.log('[TEST] Connexion fermée.');
      }
    });
  }
);