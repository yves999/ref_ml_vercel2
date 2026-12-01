
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NatureDeLaRencontreInfomation } from '@sharedModels/natureDeLaRencontre.models';
import { ApiResponse } from '@sharedModels/api.models';

@Injectable({
  providedIn: 'root'
})


export class GestionUtilisateursApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
  }

    // get all data prenomNom

      getAllDataPrenomNom(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomNom`)

      }  // get all data prenomNom



    //    getPrenom

     getPrenom(nomCible: any): Observable<any> {      

        // console.log ('nomCible3: ', nomCible );

         return this.http.get(`${this.baseURL}/backend/utilisateurs/prenom/${nomCible}`);

      } // getPrenom

      
    // getIdentifiant

    getIdentifiant(nomCible: any,prenomCible: any): Observable<any> {
      
      //  console.log ('nomCible_getIdentifiant: ', nomCible );

      //  console.log ('prenomCible_getIdentifiant: ', prenomCible );

      return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomIdentifiant/${nomCible},${prenomCible}`);
   
    }   // getIdentifiant

     // getMotPasse

     getMotPasse(nomCible: any,prenomCible: any): Observable<any> {
      
          // console.log ('nomCible: ', nomCible );

          // console.log ('prenomCible: ', prenomCible );

          return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomMotPasse/${nomCible},${prenomCible}`);
  
    } // getMotPasse

  // getEmail

     getEmail(nomCible: any,prenomCible: any): Observable<any> {
      
      // console.log ('nomCible: ', nomCible );

      // console.log ('prenomCible: ', prenomCible );

      return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomEmail/${nomCible},${prenomCible}`);

     }  // getEmail

// getFonction

getFonction(nomCible: any,prenomCible: any): Observable<any> {
      
  // console.log ('nomCible: ', nomCible );

  // console.log ('prenomCible: ', prenomCible );

  return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomFonction/${nomCible},${prenomCible}`);

 } // getFonction


// getDescriptionFonction

getDescriptionFonction(nomCible: any,prenomCible: any): Observable<any> {
      
  // console.log ('nomCible: ', nomCible );

  // console.log ('prenomCible: ', prenomCible );

  return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomDescriptionFonction/${nomCible},${prenomCible}`);

 } // getDescriptionFonction


// getAdministrateur

getAdministrateur(nomCible: any,prenomCible: any): Observable<any> {
      
  // console.log ('nomCible: ', nomCible );

  // console.log ('prenomCible: ', prenomCible );

  return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomAdministrateur/${nomCible},${prenomCible}`);

 } // getAdministrateur


// getAbonnement

getAbonnement(nomCible: any,prenomCible: any): Observable<any> {
      
  // console.log ('nomCible: ', nomCible );

  // console.log ('prenomCible: ', prenomCible );

  return this.http.get(`${this.baseURL}/backend/utilisateurs/prenomAbonnement/${nomCible},${prenomCible}`);

 } // getAbonnement

 // compteurNomPrenom

      compteurNomPrenomCreate(nomCible: any,prenomCible: any): Observable<any> {
          
        //  console.log ('nomCible: ', nomCible );

        //  console.log ('prenomCible: ', prenomCible );

         return this.http.get(`${this.baseURL}/backend/utilisateurs/compteurNomPrenom/${nomCible},${prenomCible}`);

       } // compteurNomPrenom




   // getIdUtilisateur

      getIdUtilisateur(nomCible: any,prenomCible: any): Observable<any> {
          
        // console.log ('nomCible: ', nomCible );

        // console.log ('prenomCible: ', prenomCible );

        return this.http.get(`${this.baseURL}/backend/utilisateurs/getIdUtilisateur/${nomCible},${prenomCible}`);

      }  // getIdUtilisateur
       


   // createDataUtilisateur

          createDataUtilisateur(data: any): Observable<any> {

            return this.http.post(`${this.baseURL}/backend/utilisateurs/utilisateurCreate`, data);

          }   // createDataUtilisateur


    // updateDataUtilisateur
        
        updateDataUtilisateur(data: any, nomCible: any,prenomCible: any): Observable<any> {

              // console.log ('nomCible: ', nomCible );

              // console.log ('prenomCible: ', prenomCible );

              return this.http.put(`${this.baseURL}/backend/utilisateurs/utilisateurUpdate/${nomCible},${prenomCible}`, data);

        } // updateDataUtilisateur


        //  updateDataIdUtilisateur
        
     updateDataIdUtilisateur(data: any, id: any): Observable<any> {

          // console.log ('updateDataIdUtilisateur: ', id );
       
          return this.http.put(`${this.baseURL}/backend/utilisateurs/updateDataIdUtilisateur/${id}`, data);

    }  //  updateDataIdUtilisateur   

      //deleteDataUtilisateur

        deleteDataUtilisateur(nomCible: any,prenomCible: any): Observable<any> {

          // console.log ('nomCible: ', nomCible );

          // console.log ('prenomCible: ', prenomCible );

          return this.http.delete(`${this.baseURL}/backend/utilisateurs/utilisateurDelete/${nomCible},${prenomCible}`);

        }  //deleteDataUtilisateur
       
      //  compteurIdentifiant

      compteurIdentifiant(identifiantCible: any): Observable<any> {
          
        // console.log ('identifiantCible: ', identifiantCible);    

        return this.http.get(`${this.baseURL}/backend/utilisateurs/compteurIdentifiant/${identifiantCible}`);
       
      }  //  compteurIdentifiant

      //  compteurIdentifiantModif

    compteurIdentifiantModif(nomCible: any,prenomCible: any,identifiantCible: any,motPasseCible: any): Observable<any> {
          
        // console.log ('nomCibleModif: ', nomCible );

        // console.log ('prenomCibleModif: ', prenomCible );

        // console.log ('identifiantCibleModif: ', identifiantCible );

        // console.log ('motPasseCibleModif: ', motPasseCible );

        return this.http.get(`${this.baseURL}/backend/utilisateurs/compteurNomPrenomModif/${nomCible},${prenomCible},${identifiantCible},${motPasseCible}`);
    }


    
    // sendMail

    sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
              
      // console.log ('expediteurCibleSendMail: ', expediteurCible );

      // console.log ('destinataireCibleSendMail: ', destinataireCible );

      // console.log ('sujetCibleSendMail: ', sujetCible);

      // console.log ('messageCibleSendMail: ', messageCible );

      // const email = {to: expediteurCible, subject: sujetCible, htmlbody: messageCible};

      const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};

      // return this.http.put(`${this.baseURL}/backend/identifiants/mail/${expediteurCible},${destinataireCible},${sujetCible},${messageCible}`, email);

      return this.http.put( this.baseURL + '/backend/identifiants/mail/'  , email);


    }  // sendMail

    // getRecherche

    getRecherche(): Observable<any> {

      // console.log( 'getRecherche');      

      return this.http.get(`${this.baseURL}/backend/utilisateurs/getRecherche`);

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


} // export class GestionUtilisateursApiService











