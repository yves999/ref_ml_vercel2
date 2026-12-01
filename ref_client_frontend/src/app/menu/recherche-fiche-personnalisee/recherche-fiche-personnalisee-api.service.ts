
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class RechercheFichePersonnaliseeApiService {
  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }

    // getAllFamille

    getAllFamille(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFichePersonnalisee/getAllFamille`)    

    }  // getAllFamille


       // getRecherchePartenaire

       getRecherchePartenaire(famille:any): Observable<any> {       

                // console.log(" famille: " + famille); 
      
              let  params = new HttpParams().set('famille', famille)
                    
          
              // console.log(" params: " + params); 

              return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRecherchePartenaire',{params});

        }  // getRecherchePartenaire

        // getRechercheContactPartenaire

       getRechercheContactPartenaire(famille:any,envoiCommunication:any): Observable<any> {       

          // console.log(" famille: " + famille); 
          // console.log(" envoiCommunication: " + envoiCommunication); 

          let  params = new HttpParams()
          .set('famille', famille)
          .set('envoiCommunication', envoiCommunication)        
        
          // console.log(" params: " + params); 

          return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheContactPartenaire',{params});

        }  // getRechercheContactPartenaire


         // getRechercheContactDsi

       getRechercheContactDsi(famille:any): Observable<any> {       

        // console.log(" famille: " + famille); 

        let  params = new HttpParams().set('famille', famille)               

        // console.log(" params: " + params); 

        return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheContactDsi',{params});

      }   // getRechercheContactDsi



      // getRechercheSuivi

         getRechercheSuivi(famille:any): Observable<any> {       

          //  console.log(" famille: " + famille); 
  
           let  params = new HttpParams().set('famille', famille)               
  
          //  console.log(" params: " + params); 
  
           return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheSuivi',{params});
  
        }


         // getRechercheContrat

            getRechercheContrat(famille:any): Observable<any> {       

                // console.log(" famille: " + famille); 
        
                let  params = new HttpParams().set('famille', famille)               
        
                // console.log(" params: " + params); 
      
              return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheContrat',{params});
      
            }


              // getRechercheSuiviActions

              getRechercheSuiviActions(famille:any): Observable<any> {       

                //  console.log(" famille: " + famille); 
        
                  let  params = new HttpParams().set('famille', famille)               
        
                  // console.log(" params: " + params); 
        
                  return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheSuiviActions',{params});
        
              }

                // getAllFrequence

                getAllFrequence(): Observable<any> {

                  return this.http.get(`${this.baseURL}/backend/rechercheFichePersonnalisee/getAllFrequence`)    

                }

                 // getAllType

                getAllType(): Observable<any> {
                  return this.http.get(`${this.baseURL}/backend/rechercheFichePersonnalisee/getAllType`)   
                }

                // getAllSens

                getAllSens(): Observable<any> {
                  return this.http.get(`${this.baseURL}/backend/rechercheFichePersonnalisee/getAllSens`)    
                }


                  // getAllEnvoiCommunication

                getAllEnvoiCommunication(): Observable<any> {

                  return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getAllEnvoiCommunication`)    
            
                }



                 // getRecherche

                  
                  getRecherche(famille:any,origine:any,responsable:any,etat:any): Observable<any> {       

                      // console.log(" famille: " + famille); 
                      // console.log(" origine: " + origine); 
                      // console.log(" responsable: " + responsable); 
                      // console.log(" etat: " + etat); 
                      

                      let  params = new HttpParams()
                        .set('famille', famille)
                        .set('origine', origine)
                        .set('responsable', responsable)
                        .set('etat', etat)
                      
                        // console.log(" params: " + params); 

                        return this.http.get(this.baseURL + '/backend/rechercheFicheAction/getRechercheSociete',{params});

                    }   // getRecherche

                     // getRechercheSynthese

                     getRechercheSynthese(famille:any,frequence:any,type:any,sens:any): Observable<any> {       

                                  // console.log(" famille: " + famille);                
                                  // console.log ("frequence: " + frequence);
                                  // console.log ("type: " + type);
                                  // console.log ("sens: " + sens);
                        
                          
                                  let  params = new HttpParams()
                                                    .set('famille', famille)
                                                    .set('frequence', frequence)
                                                    .set('type', type)
                                                    .set('sens', sens)

                          
                                  // console.log(" params: " + params); 
                          
                                  return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheSynthese',{params});
                          
                        } // getRechercheSynthese

                    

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
              


}




