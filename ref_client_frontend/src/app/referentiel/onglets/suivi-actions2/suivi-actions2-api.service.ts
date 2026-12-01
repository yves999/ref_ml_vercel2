
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SuiviActionsInfomation, CreatedSuiviActionsOutput } from '@sharedModels/suiviActions2.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class SuiviActions2ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }





  getSuiviActionsInfomation(societeId: number): Observable<SuiviActionsInfomation[]> {

      console.log ("societeId: ", societeId)

       return this.http.get<ApiResponse<SuiviActionsInfomation[]>>(
        `${this.baseURL}/backend/suiviActions2/allFieldsOfSuiviActions/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
  }


  deleteSuiviActions(suiviActionsId: number): Observable<Object>  {

    console.log ("suiviActionsId: ", suiviActionsId)

    return this.http.delete(
      `${this.baseURL}/backend/suiviActions2/${suiviActionsId}`
    )
  }

  
  createSuiviActions(newSuiviActions: SuiviActionsInfomation): Observable<number> {

    return this.http.post<ApiResponse<CreatedSuiviActionsOutput>>(
      `${this.baseURL}/backend/suiviActions2`, newSuiviActions
    )
      .pipe(
        map(response => response.data.createdSuiviActionsId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

  updateSuiviActions(suiviActionsId: number, updatedSuiviActions: SuiviActionsInfomation): Observable<Object> {
    return this.http.put(
      `${this.baseURL}/backend/suiviActions2/${suiviActionsId}`, updatedSuiviActions
    )
  }



  getAllDataFrequence(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/suiviActions2/allFieldsFrequence`)

  }

  getAllDataSensEchanges(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/suiviActions2/allFieldsSensEchanges`)

  }


  getAllDataCommunicationDISI(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/suiviActions2/allFieldsCommunicationDISI`)

  }

  getAllDataTypeEchange(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/suiviActions2/allFieldsTypeEchange`)

  }


  getAllDataCircuitIncident(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/suiviActions2/allFieldsCircuitIncident`)

  }



  getSensEchange(indicateursensEchange: number): Observable<any> {

    // console.log ('indicateursensEchange: ', indicateursensEchange);

    return this.http.get(`${this.baseURL}/backend/suiviActions2/${indicateursensEchange}`)

  }


  //getStatut

  getStatut(identifiant: any): Observable<any> {

    console.log( 'identifiantgetStatut: ',identifiant)
    
    return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
  }

   
           
        // remplissageHistoriquePage 
   
         remplissageHistoriquePage(page: any): Observable<any> {      
               
           let  params = new HttpParams().set('page', page);
   
           console.log(" params: " + params);  
   
           return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});
   
         } // remplissageHistoriquePage 
   


}









// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class SuiviActions2ApiService {

//   constructor() { }
// }
