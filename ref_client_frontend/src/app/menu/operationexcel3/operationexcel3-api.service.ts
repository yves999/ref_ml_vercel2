// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Operationexcel3ApiService {

//   constructor() { }
// }





import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})




export class operationexcel3ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


 // deleteSites

      deleteSites( ): Observable<any> {

          console.log(" deleteSitesApi " ); 

          return this.http.delete(`${this.baseURL}/backend/operationExcel3/deleteSites`);

      }

      
 //  deleteEp

 deleteEp( ): Observable<any> {

      console.log(" deleteSitesApi " ); 

      return this.http.delete(`${this.baseURL}/backend/operationExcel3/deleteEp`);

 }


 //  deleteEpR

 deleteEpR( ): Observable<any> {

  console.log(" deleteSitesApi " ); 

  return this.http.delete(`${this.baseURL}/backend/operationExcel3/deleteEpR`);

}


      
      // createSites

      createSites(codeSitePhysique: any, codeUnite: any): Observable<any> {

        console.log(" createSites" ); 

        let  params = new HttpParams()
          .set('codeSitePhysique', codeSitePhysique)
          .set('codeUnite', codeUnite);

          // console.log(" params: " + params);         

        return this.http.get(`${this.baseURL}/backend/operationExcel3/createSites`, {params});

      } 


         // createEp

         createEp(groupementFiltre: any, region: any,agence: any, nomenclature: any,idAgence: any, nDeSerie: any,modelePlayer: any,modeleEcran: any,nDeSerie2: any): Observable<any> {

          console.log(" createEp " ); 
  
          let  params = new HttpParams()
            .set('groupementFiltre', groupementFiltre)
            .set('region', region)
            .set('agence', agence)
            .set('nomenclature', nomenclature)
            .set('idAgence', idAgence)
            .set('nDeSerie', nDeSerie)
            .set('modelePlayer', modelePlayer)
            .set('modeleEcran', modeleEcran)
            .set('nDeSerie2', nDeSerie2);
          
  
              // console.log(" params: " + params);         
  
          return this.http.get(`${this.baseURL}/backend/operationExcel3/createEp`, {params});
  
        } 

            // createEpR

            createEpR(groupementFiltre: any, region: any,agence: any, nomenclature: any,idAgence: any,
                        nDeSerie: any,modelePlayer: any,modeleEcran: any,nDeSerie2: any,codeSitePhysique: any): Observable<any> {

              console.log(" createEp " ); 
      
              let  params = new HttpParams()
                .set('groupementFiltre', groupementFiltre)
                .set('region', region)
                .set('agence', agence)
                .set('nomenclature', nomenclature)
                .set('idAgence', idAgence)
                .set('nDeSerie', nDeSerie)
                .set('modelePlayer', modelePlayer)
                .set('modeleEcran', modeleEcran)
                .set('nDeSerie2', nDeSerie2)
                .set('codeSitePhysique', codeSitePhysique);
              
      
                  // console.log(" params: " + params);         
      
              return this.http.get(`${this.baseURL}/backend/operationExcel3/createEpR`, {params});
      
            } 


    // getAllEp

    getAllEp(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/operationExcel3/getAllEp`)    

    }


     // getAllSites

     getAllSites(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/operationExcel3/getAllSites`)    

    }


 
    // getRecherche

   getRecherche(): Observable<any> {       

              console.log(" getRechercheApi " ); 
      
              return this.http.get(this.baseURL + '/backend/operationExcel3/getRecherche');
      
   }






}

