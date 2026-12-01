
import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NatureDeLaRencontreInfomation } from '@sharedModels/natureDeLaRencontre.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})


export class DeclarerContratsApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

    // getAllDataIndicateurFamille

    getAllDataIndicateurFamille(): Observable<any> {
      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurFamille`)
    }


    // get Famille

    getFamille(societeCible: any): Observable<any> {      

      let  params = new HttpParams().set('societeCible', societeCible);

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurFamille2`,{params});

    }




    // get Societe

    getSociete(familleCible: any): Observable<any> {      
     
      let  params = new HttpParams().set('familleCible', familleCible);

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurSociete/`,{params});

     }

    

   // get PresentationDuClient

   getPresentationDuClient(indicateurCible: any): Observable<any> {      
     
        let  params = new HttpParams().set('indicateurCible', indicateurCible);           

        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPresentation`,{params});

   }


    
      // getInteretASuivreLeClient

      getInteretASuivreLeClient(indicateurCible: any): Observable<any> {      
     
        let  params = new HttpParams().set('indicateurCible', indicateurCible);
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurInteret`,{params});
    
      }


      
  //  compteur Indicateur Create

    compteurIndicateurCreate(IndicateurCreate: any): Observable<any> {      
      
       let  params = new HttpParams().set('IndicateurCreate', IndicateurCreate); 

       return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurCompteurCreate`,{params});
    }


  // create data Indicateur

  createDataIndicateur(data: any): Observable<any> {

    return this.http.post(`${this.baseURL}/backend/declarerContrats/indicateur`, data);

  } 


  // update data Indicateur
  
  updateDataIndicateur(data: any, oldSociete : string): Observable<any> {

    return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateurUpdate`, data);

  }


    // delete Data Indicateur

    deleteIndicateur( idCible: any): Observable<any> {

       return this.http.delete(`${this.baseURL}/backend/declarerContrats/deleteIndicateur/${idCible}`);

   }

    // deleteIndicateursPj


    deleteIndicateursPj( idCible: any): Observable<any> {

       return this.http.delete(`${this.baseURL}/backend/declarerContrats/deleteIndicateursPj/${idCible}`);

   }




  // delete Data contactsPartenaires

     deleteData_IndicateurContactsPartenaires( idCible: any): Observable<any> {

          return this.http.delete(`${this.baseURL}/backend/declarerContrats/contactsPartenaires/${idCible}`);

     }

 // delete Data contactsDsiDg

 deleteData_IndicateurContactsDsiDg( idCible: any): Observable<any> { 

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/contactsDsiDg/${idCible}`);

}


 // delete Data suivi

 deleteData_IndicateurSuivi( idCible: any): Observable<any> { 

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/suivi/${idCible}`);

}

 
 // delete Data contratSigneClient

 deleteData_IndicateurContratSigneClient( idCible: any): Observable<any> {

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/contratSigneClient/${idCible}`);

 }

 // delete Data suiviActions

 deleteData_IndicateurSuiviActions( idCible: any): Observable<any> {

   return this.http.delete(`${this.baseURL}/backend/declarerContrats/suiviActions/${idCible}`);

}

// delete Data syntheseServices

deleteData_IndicateurSyntheseServices( idCible: any): Observable<any> {

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/syntheseServices/${idCible}`);

}



 // delete Data Indicateur_2

deleteData_Indicateur_2(data: any, societe: any): Observable<any> {

      return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateur/${societe}`, data);

}


// get Famille_Archive
    
 getFamille_Archive(indicateurCible: any): Observable<any> {      
          
          let  params = new HttpParams().set('indicateurCible', indicateurCible);
                    
          return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurFamilleArchive`,{params});

 }

    
  // UPDATE Famille_Archive
  
  updateData_Famille_Archive(data: any, familleArchive : string): Observable<any> {

     return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateur_Famille_Archive/${familleArchive}`, data);

  }



  // duplicate data  Indicateur

  duplicaData_Indicateur(data: any): Observable<any> {
       
      return this.http.post(`${this.baseURL}/backend/declarerContrats/indicateur_2`, data);

  } 

  // get indicateurs Id

  getIndicateursId(societeCible: any): Observable<any> {      
          
      let  params = new HttpParams().set('societeCible', societeCible)                                                       

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateursId`,{params});

  } 
    
  // get All DataContact

  getAllDataContact(idCible: any): Observable<any> {
      
      let  params = new HttpParams().set('idCible', idCible);  

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurAllDataContact`,{params});

  }
    
// createAllDataIndicateursPj (duplicata)

createAllDataIndicateursPj(data: any,idCible: any,idCibleDup :any): Observable<any> {

  return this.http.post(`${this.baseURL}/backend/declarerContrats/createAllDataIndicateursPj/${idCible},${idCibleDup}`,data);

} 

 // create contactsPartenaires (duplicata)

createAllDataContactsPartenaires(data: any,idCible: any,idCibleDup :any): Observable<any> {

    return this.http.post(`${this.baseURL}/backend/declarerContrats/ContactsPartenaires/${idCible},${idCibleDup}`,data);
 
} 

// create contactsDsiDg (duplicata)

createAllDataContactsDsiDg(data: any,idCible: any,idCibleDup :any): Observable<any> {
 
  return this.http.post(`${this.baseURL}/backend/declarerContrats/ContactsDsiDg/${idCible},${idCibleDup}`,data);

} 

// create suivi (duplicata)

createAllDataSuivi(data: any,idCible: any,idCibleDup :any): Observable<any> {

  return this.http.post(`${this.baseURL}/backend/declarerContrats/suivi/${idCible},${idCibleDup}`,data);

} 

// create contratSigneClient (duplicata)

createAllDataContratSigneClient(data: any,idCible: any,idCibleDup :any): Observable<any> {

  return this.http.post(`${this.baseURL}/backend/declarerContrats/contratSigneClient/${idCible},${idCibleDup}`,data);

} 

// create suiviActions (duplicata)

createAllDataSuiviActions(data: any,idCible: any,idCibleDup :any): Observable<any> {

  return this.http.post(`${this.baseURL}/backend/declarerContrats/suiviActions/${idCible},${idCibleDup}`,data);

} 

// create syntheseServices (duplicata)

createAllDataSyntheseServices(data: any,idCible: any,idCibleDup :any): Observable<any> {

  return this.http.post(`${this.baseURL}/backend/declarerContrats/syntheseServices/${idCible},${idCibleDup}`,data);

} 

 // select contactsPartenaires (duplicata)

selectContactsPartenaires(indCible: any): Observable<any> {      
            
          let  params = new HttpParams().set('indCible', indCible);

          return this.http.get(`${this.baseURL}/backend/declarerContrats/contactsPartenaires`,{params});

 }

 //  compteur Societe

 compteurSociete(indicateurCible: any): Observable<any> {      
     
    let  params = new HttpParams().set('indicateurCible', indicateurCible);

    return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurCompteur`,{params});

  }

  // getPresentationClient

  getPresentationClient(indicateurCible: any): Observable<any> {      

      let  params = new HttpParams().set('indicateurCible', indicateurCible);

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPresentation`,{params});

  }

   // getInteretSuivreLeClient


  getInteretSuivreLeClient(indicateurCible: any): Observable<any> {      

      let  params = new HttpParams().set('indicateurCible', indicateurCible);

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurInteret`,{params});

   }
   
  // getContraintes

  getContraintes(indicateurCible: any): Observable<any> {      

      let  params = new HttpParams().set('indicateurCible', indicateurCible);

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurContraintes`,{params});

  }

  getContacts(indicateurCible: any): Observable<any> {      

          let  params = new HttpParams().set('indicateurCible', indicateurCible);

          return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurContacts`,{params});

 }

 // getPrincipale

  getPrincipale(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible); 
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPrincipale`,{params});
  
  }

   // getAlertes

   getAlertes(indicateurCible: any): Observable<any> {      

          let  params = new HttpParams().set('indicateurCible', indicateurCible);
      
          return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurAlertes`,{params});
  
    }
      
   // getNomPieceJointe

   getNomPieceJointe(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurNomPieceJointe`,{params});
  
   }


    // getTypeMimePieceJointe

     getTypeMimePieceJointe(indicateurCible: any): Observable<any> {      

          let  params = new HttpParams().set('indicateurCible', indicateurCible);
      
          return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurTypeMimePieceJointe`,{params});
    
     }

    // getPieceJointe

     getPieceJointe(indicateurCible: any): Observable<any> {      

            let  params = new HttpParams().set('indicateurCible', indicateurCible);

            return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPieceJointe`,{params});
      
     }

     // getId

     getId(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);

        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurId`,{params});
  
      }

     // getRecherche

     getRecherche(): Observable<any> {

          return this.http.get(`${this.baseURL}/backend/declarerContrats/getRecherche`);

     }
     
      // remplissageHistoriquePage 

      remplissageHistoriquePage(page: any): Observable<any> {      
            
        let  params = new HttpParams().set('page', page);  
        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

      }

        
      // remplissageJournalLog

      remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);

          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

      }  

      //getNomPrenom
 
      getNomPrenom(identifiant: any): Observable<any> {

              return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)
      }


      // getStatut

      getStatut(identifiant: any): Observable<any> {

        // console.log( 'identifiantgetStatut: ',identifiant)
        
        return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

      }  // getStatut
    

}




