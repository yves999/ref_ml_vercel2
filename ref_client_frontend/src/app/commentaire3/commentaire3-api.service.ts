
import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class Commentaire3ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  } // constructor


  
// allFieldsCommentairePj

allFieldsCommentairePj(indCible: any): Observable<any> {

  return this.http.get(`${this.baseURL}/backend/commentaire3/allFieldsCommentairePj/${indCible}`)

}


// getRecherchCommentaireIdPj

getRecherchCommentaireIdPj(commentaireNomPj:any,idCommentaire:any): Observable<any> {       

  let  params = new HttpParams()
  .set('commentaireNomPj', commentaireNomPj)
  .set('idCommentaire', idCommentaire)

  return this.http.get(this.baseURL + '/backend/commentaire3/getRecherchCommentaireIdPj',{params});
 
}  // getRecherchCommentaireIdPj

 // getInformationCommentaire

  getInformationCommentaire(indCible: any): Observable<any> {  
     
          return this.http.get(`${this.baseURL}/backend/commentaire3/getInformationCommentaire/${indCible}`);
      
  }  // getInformationCommentaire

    //getInformationCommentaireIdentifiant2

    getInformationCommentaireIdentifiant2 (identifiantEdit: any): Observable<any> {      
        
      let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

      return this.http.get(`${this.baseURL}/backend/commentaire3/getInformationCommentaireIdentifiant2`,{params});

    }  //getInformationCommentaireIdentifiant2

    // modifCommentaire
          
    modifCommentaire(data: any, id:any): Observable<any> {
      
      return this.http.put(`${this.baseURL}/backend/commentaire3/modifCommentaire/${id}`, data);

    }   // modifCommentaire

    
   // sendMail

   sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
        const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};

        return this.http.put( this.baseURL + '/backend/identifiants/mail/', email);

    }  // sendMail
        
      // getRechercheNbFichesCommNonTraitee

      getRechercheNbFichesComNonTraitee(): Observable<any> {  

        return this.http.get(`${this.baseURL}/backend/commentaire2/getRechercheNbFichesComNonTraitee`);
        
      }  // getRechercheNbFichesCommNonTraitee
            
        // remplissageHistoriquePage 

       remplissageHistoriquePage(page: any): Observable<any> {      
              
          let  params = new HttpParams().set('page', page);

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


} // export





