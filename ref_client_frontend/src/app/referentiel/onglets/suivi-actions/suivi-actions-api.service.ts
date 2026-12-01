import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SuiviActionsInfomation, CreatedSuiviActionsOutput } from '@sharedModels/suiviActions.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class SuiviActionsApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


//  getSuiviActionsInfomation

  getSuiviActionsInfomation(societeId: number): Observable<SuiviActionsInfomation[]> {

      // console.log ("societeId: ", societeId)

       return this.http.get<ApiResponse<SuiviActionsInfomation[]>>(
        `${this.baseURL}/backend/suiviActions/allFieldsOfSuiviActions/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
  } // getSuiviActionsInfomation


  //  deleteSuiviActions

  deleteSuiviActions(suiviActionsId: number): Observable<Object>  {

    // console.log ("suiviActionsId: ", suiviActionsId)

    return this.http.delete(
      `${this.baseURL}/backend/suiviActions/${suiviActionsId}`
    )
  } //  deleteSuiviActions

  
// createSuiviActions

  createSuiviActions(newSuiviActions: SuiviActionsInfomation): Observable<number> {

    return this.http.post<ApiResponse<CreatedSuiviActionsOutput>>(
      `${this.baseURL}/backend/suiviActions`, newSuiviActions
    )
      .pipe(
        map(response => response.data.createdSuiviActionsId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )

  } // createSuiviActions

  // updateSuiviActions

  updateSuiviActions(suiviActionsId: number, updatedSuiviActions: SuiviActionsInfomation): Observable<Object> {
    return this.http.put(
      `${this.baseURL}/backend/suiviActions/${suiviActionsId}`, updatedSuiviActions
    )
  }  // updateSuiviActions


  // getAllDataEtat

  getAllDataEtat(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/suiviActions/allFieldsEtat`)

  }    // getAllDataEtat

  // getStatut

  getStatut(identifiant: any): Observable<any> {

    // console.log( 'identifiantgetStatut: ',identifiant)
    
    return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
  }  // getStatut

  // getFamille

 getFamille(idcible: any): Observable<any> {

  // console.log( 'idcible: ',idcible)      
  return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

 }  // getStatut

  // getSociete

  getSociete(idcible: any): Observable<any> {

    // console.log( 'idcible: ',idcible)      
    return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

  }  // getSociete

     
    // getRecherche

    getRecherche(societeId: number): Observable<any> {

      // console.log( 'societeId: ',societeId)      

      return this.http.get(`${this.baseURL}/backend/suiviActions/getRecherche/${societeId}`);

    }  // getRecherche


    // updatePartenaireInfomation

    updatePartenaireInfomation( societeId : number, updatedSuiviActions: SuiviActionsInfomation): Observable<any> {
            
      // console.log ("societeId_updatePartenaireInfomation : "  + societeId);

      return this.http.put(
          `${this.baseURL}/backend/suiviActions/updatePartenaireInfomation/${societeId}`, updatedSuiviActions)
      }   // updatePartenaireInfomation
     
             
          // remplissageHistoriquePage 
     
           remplissageHistoriquePage(page: any): Observable<any> {      
                 
             let  params = new HttpParams().set('page', page);
     
            //  console.log(" params: " + params);  
     
             return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});
     
           } // remplissageHistoriquePage    

      // remplissageJournalLog

                remplissageJournalLog(log: any): Observable<any> {      
                      
                    let  params = new HttpParams().set('log', log);
                    return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

                }   // remplissageJournalLog

      // getNomPrenom
 
              getNomPrenom(identifiant: any): Observable<any> {

                      return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

              } // getNomPrenom

}  // export class SuiviActionsApiService



