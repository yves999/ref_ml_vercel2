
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

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }





    // getAllDataIndicateurFamille

    getAllDataIndicateurFamille(): Observable<any> {
      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurFamille`)
    }


    // get Famille

    getFamille(societeCible: any): Observable<any> {      

      let  params = new HttpParams().set('societeCible', societeCible);

      console.log(" params: " + params); 
                                                    

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurFamille2`,{params});

    }


// getFamille(societeCible: any): Observable<any> {
  
//   console.log ('societeCible_2: ', societeCible);

//   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateur_Famille/${societeCible}`);
// }



    // get Societe

    getSociete(familleCible: any): Observable<any> {      
     
      let  params = new HttpParams().set('familleCible', familleCible);

      // console.log(" params: " + params); 
                                                   

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurSociete/`,{params});

     }

    // getSociete(familleCible: any): Observable<any> {
  
    //   console.log ('familleCible4: ', familleCible );

    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateur/${familleCible}`);
    //  }



   // get PresentationDuClient

   getPresentationDuClient(indicateurCible: any): Observable<any> {      
     
        let  params = new HttpParams().set('indicateurCible', indicateurCible);

        console.log(" params: " + params); 
                                                    

        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPresentation`,{params});

   }


    // getPresentationDuClient(indicateurCible: any): Observable<any> {
      
    //   //console.log ('indicateurCible: ', indicateurCible );

    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPresentation/${indicateurCible}`);
    // }


      // getInteretASuivreLeClient

      getInteretASuivreLeClient(indicateurCible: any): Observable<any> {      
     
        let  params = new HttpParams().set('indicateurCible', indicateurCible);
    
        console.log(" params: " + params); 
                                                     
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurInteret`,{params});
    
       }






      // getInteretASuivreLeClient(indicateurCible: any): Observable<any> {
        
      //   // //console.log ('indicateurCible_2: ', indicateurCible );

      //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurInteret/${indicateurCible}`);
      // }


      
  //  compteur Indicateur Create

    compteurIndicateurCreate(IndicateurCreate: any): Observable<any> {      
      
      let  params = new HttpParams().set('IndicateurCreate', IndicateurCreate);

      console.log(" params: " + params); 
                                                  

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurCompteurCreate`,{params});

    }

  // compteurIndicateurCreate(IndicateurCreate: any): Observable<any> {
    
  //   //console.log ('IndicateurCreate: ', IndicateurCreate );
  //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurCompteurCreate/${IndicateurCreate}`);

  // }


  // create data Indicateur

  createDataIndicateur(data: any): Observable<any> {

    return this.http.post(`${this.baseURL}/backend/declarerContrats/indicateur`, data);

  } 


  // update data Indicateur
  
  updateDataIndicateur(data: any, oldSociete : string): Observable<any> {

    console.log ('oldSociete: ', oldSociete);

    return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateurUpdate`, data);

    // return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateurUpdate/${oldSociete}`, data);

  }


    // delete Data Indicateur

    deleteIndicateur( idCible: any): Observable<any> {

      console.log("idCible_deleteData_Indicateur: ",idCible);

      return this.http.delete(`${this.baseURL}/backend/declarerContrats/deleteIndicateur/${idCible}`);

   }

    // deleteIndicateursPj


    deleteIndicateursPj( idCible: any): Observable<any> {

      console.log("idCible_deleteIndicateursPj: ",idCible);

      return this.http.delete(`${this.baseURL}/backend/declarerContrats/deleteIndicateursPj/${idCible}`);

   }





    

    // deleteData_Indicateur( societe: any): Observable<any> {

    //   return this.http.delete(`${this.baseURL}/declarerContrats/indicateur/${societe}`);

    // }


  // delete Data contactsPartenaires

     deleteData_IndicateurContactsPartenaires( idCible: any): Observable<any> {

          console.log("idCible_deleteData_IndicateurContactsPartenaires: ",idCible);

          return this.http.delete(`${this.baseURL}/backend/declarerContrats/contactsPartenaires/${idCible}`);

     }

 // delete Data contactsDsiDg

 deleteData_IndicateurContactsDsiDg( idCible: any): Observable<any> {

  console.log("idCible_deleteData_IndicateurContactsDsiDg: ",idCible);

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/contactsDsiDg/${idCible}`);

}


 // delete Data suivi

 deleteData_IndicateurSuivi( idCible: any): Observable<any> {

  console.log("idCible_deleteData_Suivi: ",idCible);

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/suivi/${idCible}`);

}

 
 // delete Data contratSigneClient

 deleteData_IndicateurContratSigneClient( idCible: any): Observable<any> {

  console.log("idCible_deleteData_IndicateurContratSigneClient: ",idCible);

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/contratSigneClient/${idCible}`);

}

 // delete Data suiviActions

 deleteData_IndicateurSuiviActions( idCible: any): Observable<any> {

  console.log("idCible_deleteData_IndicateurSuiviActions: ",idCible);

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/suiviActions/${idCible}`);

}

// delete Data syntheseServices

deleteData_IndicateurSyntheseServices( idCible: any): Observable<any> {

  console.log("idCible_deleteData_IndicateurSyntheseServices: ",idCible);

  return this.http.delete(`${this.baseURL}/backend/declarerContrats/syntheseServices/${idCible}`);

}



    // delete Data Indicateur_2

    deleteData_Indicateur_2(data: any, societe: any): Observable<any> {

      return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateur/${societe}`, data);

    }


    // get Famille_Archive



    
    getFamille_Archive(indicateurCible: any): Observable<any> {      
          
          let  params = new HttpParams().set('indicateurCible', indicateurCible);

          console.log(" params: " + params);                                                       

          return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurFamilleArchive`,{params});

    }


    // getFamille_Archive(indicateurCible: any): Observable<any> {
      
    //   console.log ('indicateurCible: ', indicateurCible );

    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateur_Famille_Archive/${indicateurCible}`);

    // }


    
  // UPDATE Famille_Archive
  
  updateData_Famille_Archive(data: any, familleArchive : string): Observable<any> {


    //console.log ('Famille_Archive_4: ', familleArchive);

    return this.http.put(`${this.baseURL}/backend/declarerContrats/indicateur_Famille_Archive/${familleArchive}`, data);

  }




    // duplicate data  Indicateur

    duplicaData_Indicateur(data: any): Observable<any> {

        console.log ('data: ', data );

      return this.http.post(`${this.baseURL}/backend/declarerContrats/indicateur_2`, data);

    } 

    // get indicateurs Id


    getIndicateursId(societeCible: any): Observable<any> {      
          
      let  params = new HttpParams().set('societeCible', societeCible)

      console.log(" params: " + params);                                                       

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateursId`,{params});

    }


   
    // getIndicateursId(societeCible: any): Observable<any> {
  
    //   console.log ('societeCible_getIndicateursId: ', societeCible);
    
    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateursId/${societeCible}`);
    // }



    
    // get All DataContact

    getAllDataContact(idCible: any): Observable<any> {
      
      let  params = new HttpParams().set('idCible', idCible);

      console.log(" params: " + params); 
                                                   

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurAllDataContact`,{params});

    }


    // getAllDataContact(idCible: any): Observable<any> {
  
    //   // console.log ('idCibleGetAllDataContact: ', idCible);
    
    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurAllDataContact/${idCible}`);
    
    // }


    
// createAllDataIndicateursPj (duplicata)

createAllDataIndicateursPj(data: any,idCible: any,idCibleDup :any): Observable<any> {


  console.log ("idCibleCreateAllDataIndicateursPj: ",idCible)

  console.log ("idCibleDupCreateAllDataIndicateursPj: ",idCibleDup )

  return this.http.post(`${this.baseURL}/backend/declarerContrats/createAllDataIndicateursPj/${idCible},${idCibleDup}`,data);

} 



 // create contactsPartenaires (duplicata)

  createAllDataContactsPartenaires(data: any,idCible: any,idCibleDup :any): Observable<any> {

    console.log ("idCibleCreateAllDataContactsPartenaires: ",idCible)

    console.log ("idCibleDupCreateAllDataContactsPartenaires: ",idCibleDup )

    return this.http.post(`${this.baseURL}/backend/declarerContrats/ContactsPartenaires/${idCible},${idCibleDup}`,data);
 
  } 


// create contactsDsiDg (duplicata)

createAllDataContactsDsiDg(data: any,idCible: any,idCibleDup :any): Observable<any> {

  // console.log ("idCibleCreateAllDataContactsDsiDg: ",idCible)

  // console.log ("idCibleDupCreateAllDataContactsDsiDg: ",idCibleDup )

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


  console.log ("idCibleCreateAllDataSuiviActions: ",idCible)

  console.log ("idCibleDupCreateAllDataSuiviActions: ",idCibleDup )

  return this.http.post(`${this.baseURL}/backend/declarerContrats/suiviActions/${idCible},${idCibleDup}`,data);

} 



// create syntheseServices (duplicata)

createAllDataSyntheseServices(data: any,idCible: any,idCibleDup :any): Observable<any> {

  return this.http.post(`${this.baseURL}/backend/declarerContrats/syntheseServices/${idCible},${idCibleDup}`,data);

} 



 // select contactsPartenaires (duplicata)


     selectContactsPartenaires(indCible: any): Observable<any> {      
            
          let  params = new HttpParams().set('indCible', indCible);

          console.log(" params: " + params); 
                                                      

          return this.http.get(`${this.baseURL}/backend/declarerContrats/contactsPartenaires`,{params});

        }


    // selectContactsPartenaires(indCible: any): Observable<any> {

           
    //     console.log ('indCibleSelectContactsPartenaires: ', indCible);
      
    //      return this.http.get(`${this.baseURL}/backend/declarerContrats/contactsPartenaires/${indCible}`);
      
    //     // return this.http.get(`${this.baseURL}/declarerContrats/contactsPartenaires/${indCible}`);
      
    //   }   

  //  compteur Societe

  compteurSociete(indicateurCible: any): Observable<any> {      
     
    let  params = new HttpParams().set('indicateurCible', indicateurCible);

    console.log(" params: " + params); 
                                                 

    return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurCompteur`,{params});

   }



  // compteurSociete(indicateurCible: any): Observable<any> {
  
  //   //console.log ('indicateurCible: ', indicateurCible );
  
  //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateur_Compteur/${indicateurCible}`);
  // }


 
  
 




    // getPresentationClient


    getPresentationClient(indicateurCible: any): Observable<any> {      

      let  params = new HttpParams().set('indicateurCible', indicateurCible);

      console.log(" params: " + params); 
                                                    

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPresentation`,{params});

  }




    // getPresentation_du_client(indicateurCible: any): Observable<any> {
      
    //   // //console.log ('indicateurCible: ', indicateurCible );


    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateur_Presentation/${indicateurCible}`);
    // }


    // getInteretSuivreLeClient


    getInteretSuivreLeClient(indicateurCible: any): Observable<any> {      

      let  params = new HttpParams().set('indicateurCible', indicateurCible);

      console.log(" params: " + params); 
                                                    

      return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurInteret`,{params});

    }

    // getInteretSuivreLeClient(indicateurCible: any): Observable<any> {
      
    //   console.log ('indicateurCible_getInteret_a_suivre_le_client: ', indicateurCible );

    //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateur_Interet/${indicateurCible}`);
    // }

  // getContraintes

  getContraintes(indicateurCible: any): Observable<any> {      

    let  params = new HttpParams().set('indicateurCible', indicateurCible);

    console.log(" params: " + params); 
                                                  

    return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurContraintes`,{params});

  }



  // getContraintes(indicateurCible: any): Observable<any> {
      
  //     // console.log ('indicateurCible_getContraintes: ', indicateurCible );

  //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurContraintes/${indicateurCible}`);
  // }


   // getContacts


   getContacts(indicateurCible: any): Observable<any> {      

    let  params = new HttpParams().set('indicateurCible', indicateurCible);

    console.log(" params: " + params); 
                                                  

    return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurContacts`,{params});

  }




  //  getContacts(indicateurCible: any): Observable<any> {
      
  //   // console.log ('indicateurCible_getContraintes: ', indicateurCible );

  //     return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurContacts/${indicateurCible}`);
  //  }




    // getPrincipale

    getPrincipale(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);
    
        console.log(" params: " + params); 
                                                      
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPrincipale`,{params});
  
    }



    // getPrincipale(indicateurCible: any): Observable<any> {
      
    //   // console.log ('indicateurCible_getContraintes: ', indicateurCible );
  
    //     return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPrincipale/${indicateurCible}`);
    //  }



      // getAlertes


      getAlertes(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);
    
        console.log(" params: " + params); 
                                                      
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurAlertes`,{params});
  
      }



      
      // getNomPieceJointe


      getNomPieceJointe(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);
    
        console.log(" params: " + params); 
                                                      
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurNomPieceJointe`,{params});
  
      }


      // getTypeMimePieceJointe


        getTypeMimePieceJointe(indicateurCible: any): Observable<any> {      

          let  params = new HttpParams().set('indicateurCible', indicateurCible);
      
          console.log(" params: " + params); 
                                                        
      
          return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurTypeMimePieceJointe`,{params});
    
        }


          // getPieceJointe


          getPieceJointe(indicateurCible: any): Observable<any> {      

            let  params = new HttpParams().set('indicateurCible', indicateurCible);
        
            console.log(" params: " + params); 
                                                          
        
            return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurPieceJointe`,{params});
      
          }



    // getAlertes(indicateurCible: any): Observable<any> {
      
    //   // console.log ('indicateurCible_getContraintes: ', indicateurCible );
  
    //     return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurAlertes/${indicateurCible}`);
    //  }


       // getId

       getId(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);
    
        console.log(" params: " + params); 
                                                      
    
        return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurId`,{params});
  
      }


        
    // getRecherche

    getRecherche(): Observable<any> {

      console.log( 'getRecherche');           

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






      // getId(indicateurCible: any): Observable<any> {
      
      // // console.log ('indicateurCible_getContraintes: ', indicateurCible );
  
      //   return this.http.get(`${this.baseURL}/backend/declarerContrats/indicateurId/${indicateurCible}`);
      // }



}







// compteurActivityCreate(ActivityCreate: any): Observable<any> {
      
//   //console.log ('ActivityCreate: ', ActivityCreate );

//   return this.http.get(`${this.baseURL}/natureDeLaRencontre/allFieldsNatureDeLaRencontre_2/${ActivityCreate}`);
// }



// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class declarerContratsApiService {

//   constructor() { }
// }
