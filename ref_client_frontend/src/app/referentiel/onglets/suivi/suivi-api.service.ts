
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SuiviInfomation,CreatedSuiviOutput } from '@sharedModels/suivi.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})

export class SuiviApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  // getSuiviInfomation

  getSuiviInfomation(societeId: number): Observable<SuiviInfomation[]> {
       return this.http.get<ApiResponse<SuiviInfomation[]>>(
        `${this.baseURL}/backend/suivi/allFieldsOfSuivi/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
  } // getSuiviInfomation

  //  createSuivi

  createSuivi(newSuivi: SuiviInfomation): Observable<number> {

    return this.http.post<ApiResponse<CreatedSuiviOutput>>(
      `${this.baseURL}/backend/suivi`, newSuivi
    )
      .pipe(
        map(response => response.data.createdSuiviId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  } //  createSuivi
 
//  deleteSuivi
  
    deleteSuivi(suiviId: number): Observable<Object>  {
      return this.http.delete(
        `${this.baseURL}/backend/suivi/${suiviId}`
      )
    } //  deleteSuivi

// updateSuivi

    updateSuivi(suiviId: number, updatedSuivi: SuiviInfomation): Observable<Object> {

      // console.log(`suiviId: `, suiviId);

      return this.http.put(
        `${this.baseURL}/backend/suivi/${suiviId}`, updatedSuivi
      )
    } // updateSuivi
  
  // getAllDataNatureDeLaRencontre()

    getAllDataNatureDeLaRencontre(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/suivi/allFieldsNatureDeLaRencontre`)
  
    }  // getAllDataNatureDeLaRencontre()


   // getFamille

 getFamille(idcible: any): Observable<any> {

  // console.log( 'idcible: ',idcible)      
  return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

}  // getFamille

    
    // getStatut

    getStatut(identifiant: any): Observable<any> {

      // console.log( 'identifiantgetStatut: ',identifiant)
      
      return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

    }  // getStatut

    // getSociete

    getSociete(idcible: any): Observable<any> {

      // console.log( 'idcible: ',idcible)      

      return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

    } // getSociete
        
    // getRecherche

    getRecherche(societeId: number): Observable<any> {

      // console.log( 'societeId: ',societeId)      

      return this.http.get(`${this.baseURL}/backend/suivi/getRecherche/${societeId}`);

    }  // getRecherche


    // updatePartenaireInfomation

    updatePartenaireInfomation( societeId : number, updatedSuivi: SuiviInfomation): Observable<any> {
                
      // console.log ("societeId_updatePartenaireInfomation : "  + societeId);

      return this.http.put(
          `${this.baseURL}/backend/suivi/updatePartenaireInfomation/${societeId}`, updatedSuivi)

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


} // export class SuiviApiService 



