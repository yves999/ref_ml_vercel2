
import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NatureDeLaRencontreInfomation } from '@sharedModels/natureDeLaRencontre.models';
import { ApiResponse } from '@sharedModels/api.models';

@Injectable({
  providedIn: 'root'
})
export class GererActivitesApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

// getAllDataNatureDeLaRencontre

    getAllDataNatureDeLaRencontre(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre`)      

    }

 // compteurActivityCreate

    compteurActivityCreate(ActivityCreate: any): Observable<any> {
      
      let  params = new HttpParams().set('ActivityCreate', ActivityCreate)                                                   

      return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_2`,{params});

    }
    
 // create data  Nature_de_la_rencontre

    createData(data: any): Observable<any> {

      return this.http.post(`${this.baseURL}/backend/natureDeLaRencontre`, data);

    } 

  // delete Data Nature_de_la_rencontre

    deleteData( activite: any): Observable<any> {     

      return this.http.delete(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_3/${activite}`);

    }

  // update data  Nature_de_la_rencontre
      
      updateData(data: any, oldName : string): Observable<any> {

        return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_4/${oldName}`, data);

      }
      
    // updateData2  suivi
      
      updateData2(data: any, oldName : string): Observable<any> {

        return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/updateData2/${oldName}`, data);

      }

   // updateData2  suivi
          
    delete2(data: any, oldName : string): Observable<any> {

      return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/delete2/${oldName}`, data);

    }
    
    // getRecherche

    getRecherche(): Observable<any> {              

      return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/getRecherche`);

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


