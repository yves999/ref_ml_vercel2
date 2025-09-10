import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class RechercheFicheSyntheseServicesApiService {

  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
  }


  
    // getAllFrequence

    getAllFrequence(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllFrequence`)    

    }

    // getAllType

    getAllType(): Observable<any> {
      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllType`)   
    }

     // getAllFamille

     getAllFamille(): Observable<any> {
      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllFamille`)   
    }

    // getAllSens

    getAllSens(): Observable<any> {
      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllSens`)    
    }


    // getRecherche

  // getRechercheSynthese

  getRecherche(frequence:any,type:any,famille:any,sens:any): Observable<any> {       

    console.log(" famille: " + famille);                
    console.log ("frequence: " + frequence);
    console.log ("type: " + type);
    console.log ("sens: " + sens);


    let  params = new HttpParams()
                      .set('famille', famille)
                      .set('frequence', frequence)
                      .set('type', type)
                      .set('sens', sens);


    console.log(" params: " + params); 

    return this.http.get(this.baseURL + '/backend/rechercheFicheSyntheseServices/getRechercheSociete',{params});

  }


  // remplissageHistoriquePage 

  remplissageHistoriquePage(page: any): Observable<any> {      
        
    let  params = new HttpParams().set('page', page);

    console.log(" params: " + params);  

    return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

  } // remplissageHistoriquePage 








    // getRecherche(frequence:any,type:any,famille:any,sens:any): Observable<any> {       

    //     console.log(" frequence: " + frequence); 
    //     console.log(" type: " + type); 
    //     console.log(" famille: " + famille); 
    //     console.log(" sens: " + sens); 


    //     // return this.http.get(`${this.baseURL}/backend/utilisateurs/compteurNomPrenomModif/${nomCible},${prenomCible},${identifiantCible},${motPasseCible}`);

    //   return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getRechercheSociete/${frequence},${type},${famille},${sens}`);


    // }

    // getRecherche(): Observable<any> {       

    //   console.log ('res.data2: ');

    //   return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getRechercheSociete`);
    // }

}



