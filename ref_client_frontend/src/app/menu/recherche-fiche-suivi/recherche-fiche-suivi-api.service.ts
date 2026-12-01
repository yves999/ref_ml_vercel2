
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class RechercheFicheSuiviApiService {
  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }


    // getAllFamille

    getAllFamille(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSuivi/getAllFamille`)    

    }  // getAllFamille


    // getAllDate

    getAllDate(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSuivi/getAllDate`)    

    }

     // getAllNature

     getAllNature(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSuivi/getAllNature`)    

    }   // getAllDate


   // getAllParticipants

   getAllParticipants(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/rechercheFicheSuivi/getAllParticipants`)    

  }   // getAllParticipants


  // getAllparticipantsDSI

  getAllParticipantsDSI(): Observable<any> {

    return this.http.get(`${this.baseURL}/backend/rechercheFicheSuivi/getAllParticipantsDSI`)    

  }   // getAllparticipantsDSI


  // getRecherche

  getRecherche(famille:any,date:any,nature:any,participants:any,participantsDSI:any): Observable<any> {       

    // console.log(" famille: " + famille); 
    // console.log(" date: " + date); 
    // console.log(" nature: " + nature); 
    // console.log(" participants: " + participants); 
    // console.log(" participantsDSI: " + participantsDSI); 
  

    let  params = new HttpParams()
      .set('famille', famille)
      .set('date', date)
      .set('nature', nature)
      .set('participants', participants)
      .set('participantsDSI', participantsDSI);

      // console.log(" params: " + params); 

      return this.http.get(this.baseURL + '/backend/rechercheFicheSuivi/getRechercheSociete',{params});

  }  // getRecherche


    // remplissageHistoriquePage 

    remplissageHistoriquePage(page: any): Observable<any> {      
          
      let  params = new HttpParams().set('page', page);

      // console.log(" params: " + params);  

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

      
      // getStatut

      getStatut(identifiant: any): Observable<any> {

        // console.log( 'identifiantgetStatut: ',identifiant)
        
        return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

      }  // getStatut



}  // export class RechercheFicheSuiviApiService









