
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

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }


    // getAllFamille

    getAllFamille(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFichePersonnalisee/getAllFamille`)    

    }


       // getRecherchePartenaire

       getRecherchePartenaire(famille:any): Observable<any> {       

                console.log(" famille: " + famille); 
      
              let  params = new HttpParams().set('famille', famille)
                    
          
              console.log(" params: " + params); 

              return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRecherchePartenaire',{params});

        }

        // getRechercheContactPartenaire

       getRechercheContactPartenaire(famille:any): Observable<any> {       

          console.log(" famille: " + famille); 

          let  params = new HttpParams().set('famille', famille)               
  
          console.log(" params: " + params); 

          return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheContactPartenaire',{params});

        }


         // getRechercheContactDsi

       getRechercheContactDsi(famille:any): Observable<any> {       

        console.log(" famille: " + famille); 

        let  params = new HttpParams().set('famille', famille)               

        console.log(" params: " + params); 

        return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheContactDsi',{params});

      }


         // getRechercheSuivi

         getRechercheSuivi(famille:any): Observable<any> {       

          console.log(" famille: " + famille); 
  
          let  params = new HttpParams().set('famille', famille)               
  
          console.log(" params: " + params); 
  
          return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheSuivi',{params});
  
        }


            // getRechercheContrat

            getRechercheContrat(famille:any): Observable<any> {       

              console.log(" famille: " + famille); 
      
              let  params = new HttpParams().set('famille', famille)               
      
              console.log(" params: " + params); 
      
              return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheContrat',{params});
      
            }


              // getRechercheSuiviActions

              getRechercheSuiviActions(famille:any): Observable<any> {       

                console.log(" famille: " + famille); 
        
                let  params = new HttpParams().set('famille', famille)               
        
                console.log(" params: " + params); 
        
                return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheSuiviActions',{params});
        
              }


               // getRechercheSynthese

               getRechercheSynthese(famille:any): Observable<any> {       

                console.log(" famille: " + famille); 
        
                let  params = new HttpParams().set('famille', famille)               
        
                console.log(" params: " + params); 
        
                return this.http.get(this.baseURL + '/backend/rechercheFichePersonnalisee/getRechercheSynthese',{params});
        
              }
  






}





// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class RechercheFichePersonnaliseeApiService {

//   constructor() { }
// }
