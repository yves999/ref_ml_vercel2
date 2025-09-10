
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class RechercheFichePartenaireApiService {
  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }
  
           // getAllFamille

                  getAllFamille(): Observable<any> {

                    return this.http.get(`${this.baseURL}/backend/rechercheFichePartenaire/getAllFamille`)    
            
                  }

          // getAllSociete

                  getAllSociete(): Observable<any> {

                    return this.http.get(`${this.baseURL}/backend/rechercheFichePartenaire/getAllSociete`)    

                  }


          // getRecherche

                  getRecherche(famille:any,societe:any): Observable<any> {       

                        console.log(" famille: " + famille); 
                        console.log(" societe: " + societe); 
                
            
                      let  params = new HttpParams()
                        .set('famille', famille)
                        .set('societe', societe)         
                  
                      console.log(" params: " + params); 

                      return this.http.get(this.baseURL + '/backend/rechercheFichePartenaire/getRechercheSociete',{params});

                  }


            // remplissageHistoriquePage 

            remplissageHistoriquePage(page: any): Observable<any> {      
                  
              let  params = new HttpParams().set('page', page);

              console.log(" params: " + params);  

              return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

            } // remplissageHistoriquePage 


                  

    
  }
    