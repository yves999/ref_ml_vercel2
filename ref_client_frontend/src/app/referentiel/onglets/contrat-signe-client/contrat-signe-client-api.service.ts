
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ContratSigneClientInfomation, CreatedContratSigneClientOutput } from '@sharedModels/contratSigneClient.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class ContratSigneClientApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }



  getContratSigneClientInfomation(societeId: number): Observable<ContratSigneClientInfomation[]> {

      // console.log ("societeId: ", societeId)

       return this.http.get<ApiResponse<ContratSigneClientInfomation[]>>(
        `${this.baseURL}/backend/contratSigneClient/allFieldsOfContratSigneClient/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
  }

 
  deleteContratSigneClient(contratSigneClientId: number): Observable<Object>  {

    console.log ("contratSigneClientId: ", contratSigneClientId)

    return this.http.delete(
      `${this.baseURL}/backend/contratSigneClient/${contratSigneClientId}`
    )
  }


  


  updateContratSigneClient(contratSigneClientId: number, updatedContratSigneClient: ContratSigneClientInfomation): Observable<Object> {

      console.log("T2642: ");
      console.log("T2643: ");
      console.log("T2644: ",contratSigneClientId);
    
       return this.http.put(
      `${this.baseURL}/backend/contratSigneClient/${contratSigneClientId}`, updatedContratSigneClient
    )

  }



  createContratSigneClient(newContratSigneClient: ContratSigneClientInfomation): Observable<number> {

    return this.http.post<ApiResponse<CreatedContratSigneClientOutput>>(
      `${this.baseURL}/backend/contratSigneClient`, newContratSigneClient
    )
      .pipe(
        map(response => response.data.createdContratSigneClientId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

    //getStatut

    getStatut(identifiant: any): Observable<any> {

      // console.log( 'identifiantgetStatut: ',identifiant)
      
      return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
    }


    //getSociete

      getSociete(idcible: any): Observable<any> {

        // console.log( 'idcible: ',idcible)      
        return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

      }

      //getFamille

      getFamille(idcible: any): Observable<any> {

        // console.log( 'idcible: ',idcible)      
        return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

      }

        
       // getRecherche

        getRecherche(societeId: number): Observable<any> {

          console.log( 'societeId: ',societeId)      

          // return this.http.get(`${this.baseURL}/backend/contratSigneClient/getRecherche/${societeId}`);

          return this.http.get(`${this.baseURL}/backend/contratSigneClient/getRecherche/${societeId}`)

        }


        // getRecherche

// getRecherche(societeId: number): Observable<any> {

//   console.log( 'societeId: ',societeId)      

//   return this.http.get(`${this.baseURL}/backend/contactsPartenaires/getRecherche/${societeId}`);

// }



      // updatePartenaireInfomation

      updatePartenaireInfomation( societeId : number, updatedContratSigneClient: ContratSigneClientInfomation): Observable<any> {

              
              console.log ("societeId_updatePartenaireInfomation : "  + societeId);

              return this.http.put(
              `${this.baseURL}/backend/contratSigneClient/updatePartenaireInfomation/${societeId}`, updatedContratSigneClient)
      }


      
              
           // remplissageHistoriquePage 
      
            remplissageHistoriquePage(page: any): Observable<any> {      
                  
              let  params = new HttpParams().set('page', page);
      
              // console.log(" params: " + params);  
      
              return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});
      
            } // remplissageHistoriquePage 
      


}








// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ContratSigneClientApiService {

//   constructor() { }
// }
