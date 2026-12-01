import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class RechercheFicheContactsPartenairesApiService {

  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

    // getAllNom

    getAllNom(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllNom`)    

    } // getAllNom

     // getAllPrenom

     getAllPrenom(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllPrenom`)    

    } // getAllPrenom

     // getAllFonction

     getAllFonction(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllFonction`)    

     }   // getAllFonction

     // getAllFamille

     getAllFamille(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllFamille`)    

     } // getAllFamille

      // getAllDirection

      getAllDirection(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllDirection`)    
  
       }  // getAllDirection

      // getAllEnvoiCommunication

      getAllEnvoiCommunication(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllEnvoiCommunication`)    
  
      } // getAllEnvoiCommunication     


       // getRecherche

        getRecherche(nom:any,prenom:any,fonction:any,famille:any,direction:any,envoiCommunication:any): Observable<any> {       

                // console.log(" nom: " + nom); 
                // console.log(" prenom: " + prenom); 
                // console.log(" fonction: " + fonction); 
                // console.log(" famille: " + famille); 
                // console.log(" direction: " + direction); 
                // console.log(" envoiCommunication: " + envoiCommunication); 
              
              // return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getRechercheSociete/${nom},${prenom},${fonction},${famille},${direction}`);

            let  params = new HttpParams()
              .set('nom', nom)
              .set('prenom', prenom)
              .set('fonction', fonction)
              .set('famille', famille)
              .set('direction', direction)
              .set('envoiCommunication', envoiCommunication);

              // console.log(" params: " + params); 

              return this.http.get(this.baseURL + '/backend/rechercheFicheContactsPartenaires/getRechercheSociete'  ,{params});

        } // getRecherche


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

          //getNomPrenom
    
          getNomPrenom(identifiant: any): Observable<any> {

                  return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

          } //getNomPrenom

          
          // getStatut

              getStatut(identifiant: any): Observable<any> {

                // console.log( 'identifiantgetStatut: ',identifiant)
                
                return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

              }  // getStatut




} // RechercheFicheContactsPartenairesApiService


