
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SyntheseServicesInfomation, CreatedSyntheseServicesOutput } from '@sharedModels/syntheseServices.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class SyntheseServicesApiService {
 
  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  // getSyntheseServicesInfomation

  getSyntheseServicesInfomation(societeId: number): Observable<SyntheseServicesInfomation[]> {

      // console.log ("societeId: ", societeId)

       return this.http.get<ApiResponse<SyntheseServicesInfomation[]>>(
        `${this.baseURL}/backend/syntheseServices/allFieldsOfSyntheseServices/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
   }  // getSyntheseServicesInfomation
 
  //  deleteSyntheseServices

   deleteSyntheseServices(syntheseServicesId: number): Observable<Object>  {

    // console.log ("syntheseServicesId: ", syntheseServicesId)

    // return this.http.delete(
    //   `${this.baseURL}/syntheseServices/${syntheseServicesId}`
    // );

    return this.http.delete(
      `${this.baseURL}/backend/syntheseServices/${syntheseServicesId}`
    )
    
  }   //  deleteSyntheseServices


  // deleteSuiviActions(suiviActionsId: number): Observable<Object>  {

  //   console.log ("suiviActionsId: ", suiviActionsId)

  //   return this.http.delete(
  //     `${this.baseURL}/suiviActions/${suiviActionsId}`
  //   )
  // }


// createSyntheseServices
  
  createSyntheseServices(newSyntheseServices: SyntheseServicesInfomation): Observable<number> {

    return this.http.post<ApiResponse<CreatedSyntheseServicesOutput>>(
      `${this.baseURL}/backend/syntheseServices`, newSyntheseServices
    )
      .pipe(
        map(response => response.data.createdSyntheseServicesId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  } 
// createSyntheseServices


// updateSyntheseServices

  updateSyntheseServices(syntheseServicesId: number, updatedSyntheseServices: SyntheseServicesInfomation): Observable<Object> {

    // console.log ("syntheseServicesId_Update_2: ", syntheseServicesId);

    return this.http.put(
      `${this.baseURL}/backend/syntheseServices/${syntheseServicesId}`, updatedSyntheseServices
    )
  } // updateSyntheseServices


  // getAllDataFrequence

  getAllDataFrequence(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/syntheseServices/allFieldsFrequence`)

  } 
  // getAllDataFrequence


  getAllDataSensEchanges(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/syntheseServices/allFieldsSensEchanges`)

  }

  // getAllDataCircuitIncident

  getAllDataCircuitIncident(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/syntheseServices/allFieldsCircuitIncident`)

  } // getAllDataCircuitIncident

  // getAllDataCommunicationDISI

  getAllDataCommunicationDISI(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/syntheseServices/allFieldsCommunicationDISI`)

  } // getAllDataCommunicationDISI

  // getAllDataTypeEchange

  getAllDataTypeEchange(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/syntheseServices/allFieldsTypeEchange`)

  }  // getAllDataTypeEchange


  // getStatut

  getStatut(identifiant: any): Observable<any> {

    // console.log( 'identifiantgetStatut: ',identifiant)
    
    return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

  } // getStatut


// getFamille

getFamille(idcible: any): Observable<any> {

  // console.log( 'idcible: ',idcible)      

  return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

} // getFamille

  // getSociete

  getSociete(idcible: any): Observable<any> {

    // console.log( 'idcible: ',idcible)

    return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

  }   // getSociete
 
    // getRecherche

    getRecherche(societeId: number): Observable<any> {

      // console.log( 'societeId: ',societeId)      

      return this.http.get(`${this.baseURL}/backend/syntheseServices/getRecherche/${societeId}`);
 
    }  // getRecherche




    // updatePartenaireInfomation

    updatePartenaireInfomation( societeId : number, updatedSyntheseServices: SyntheseServicesInfomation): Observable<any> {
            
      // console.log ("societeId_updatePartenaireInfomation : "  + societeId);

      return this.http.put(
          `${this.baseURL}/backend/syntheseServices/updatePartenaireInfomation/${societeId}`, updatedSyntheseServices)

       } // updatePartenaireInfomation   
           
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

}  // export class SyntheseServicesApiService


  





















