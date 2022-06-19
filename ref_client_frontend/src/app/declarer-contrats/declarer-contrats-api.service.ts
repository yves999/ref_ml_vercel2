
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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





    // get all data indicateur_Famille

    getAllDataIndicateurFamille(): Observable<any> {


      return this.http.get(`${this.baseURL}/identicateurs/indicateurFamille`)
    }



    // get Societe

    getSociete(familleCible: any): Observable<any> {
  
       // //console.log ('familleCible: ', familleCible );

      return this.http.get(`${this.baseURL}/identicateurs/indicateur/${familleCible}`);
     }


    // getPresentation_du_client

    getPresentationDuClient(indicateurCible: any): Observable<any> {
      
      //console.log ('indicateurCible: ', indicateurCible );

      return this.http.get(`${this.baseURL}/identicateurs/indicateurPresentation/${indicateurCible}`);
    }


      // getInteretASuivreLeClient

      getInteretASuivreLeClient(indicateurCible: any): Observable<any> {
        
        // //console.log ('indicateurCible_2: ', indicateurCible );

        return this.http.get(`${this.baseURL}/identicateurs/indicateurInteret/${indicateurCible}`);
      }

  //  compteur Indicateur Create

  compteurIndicateurCreate(IndicateurCreate: any): Observable<any> {
    
    //console.log ('IndicateurCreate: ', IndicateurCreate );
    return this.http.get(`${this.baseURL}/identicateurs/indicateurCompteurCreate/${IndicateurCreate}`);
  }


  // create data  Indicateur

  createDataIndicateur(data: any): Observable<any> {

    return this.http.post(`${this.baseURL}/identicateurs/indicateur`, data);

  } 


  // update data Indicateur
  
  updateDataIndicateur(data: any, oldSociete : string): Observable<any> {

    console.log ('oldSociete: ', oldSociete);

    return this.http.put(`${this.baseURL}/identicateurs/indicateurUpdate/${oldSociete}`, data);

  }


    // delete Data Indicateur

    deleteData_Indicateur( societe: any): Observable<any> {

      return this.http.delete(`${this.baseURL}/identicateurs/indicateur/${societe}`);

    }


    // delete Data Indicateur_2

    deleteData_Indicateur_2(data: any, societe: any): Observable<any> {

      return this.http.put(`${this.baseURL}/identicateurs/indicateur/${societe}`, data);

    }


    // get Famille_Archive

    getFamille_Archive(indicateurCible: any): Observable<any> {
      
      console.log ('indicateurCible: ', indicateurCible );

      return this.http.get(`${this.baseURL}/identicateurs/indicateur_Famille_Archive/${indicateurCible}`);
    }


    
  // UPDATE Famille_Archive
  
  updateData_Famille_Archive(data: any, familleArchive : string): Observable<any> {


    //console.log ('Famille_Archive_4: ', familleArchive);

    return this.http.put(`${this.baseURL}/identicateurs/indicateur_Famille_Archive/${familleArchive}`, data);

  }




    // duplicate data  Indicateur

    duplicaData_Indicateur(data: any): Observable<any> {

      return this.http.post(`${this.baseURL}/identicateurs/indicateur_2`, data);

    } 


  //  compteur Societe

  compteurSociete(indicateurCible: any): Observable<any> {
  
    //console.log ('indicateurCible: ', indicateurCible );
  
    return this.http.get(`${this.baseURL}/identicateurs/indicateur_Compteur/${indicateurCible}`);
  }

  // router.get('/indicateur_Famille/:societeCible', (req, res) => {
  
  // get Famille

  getFamille(societeCible: any): Observable<any> {
    
    console.log ('societeCible_2: ', societeCible);

    return this.http.get(`${this.baseURL}/identicateurs/indicateur_Famille/${societeCible}`);
  }


    // getPresentation_du_client

    getPresentation_du_client(indicateurCible: any): Observable<any> {
      
      // //console.log ('indicateurCible: ', indicateurCible );


      return this.http.get(`${this.baseURL}/identicateurs/indicateur_Presentation/${indicateurCible}`);
    }


    // getInteret_a_suivre_le_client

    getInteret_a_suivre_le_client(indicateurCible: any): Observable<any> {
      
      // //console.log ('indicateurCible_2: ', indicateurCible );

      return this.http.get(`${this.baseURL}/identicateurs/indicateur_Interet/${indicateurCible}`);
    }


}







// compteurActivityCreate(ActivityCreate: any): Observable<any> {
      
//   //console.log ('ActivityCreate: ', ActivityCreate );

//   return this.http.get(`${this.baseURL}/natureDeLaRencontre/allFieldsNatureDeLaRencontre_2/${ActivityCreate}`);
// }



// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class DeclarerContratsApiService {

//   constructor() { }
// }
