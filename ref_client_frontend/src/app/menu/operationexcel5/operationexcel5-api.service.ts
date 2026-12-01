

import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})

export class operationexcel5ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


// deleteListesRGC

      deleteListesRGC( ): Observable<any> {

          console.log(" deleteListesRGC " ); 

          return this.http.delete(`${this.baseURL}/backend/operationExcel5/deleteListesRGC`);

      }


      
// deleteNomStructure

      deleteNomStructure( ): Observable<any> {

          console.log(" deleteNomStructure " ); 

          return this.http.delete(`${this.baseURL}/backend/operationExcel5/deleteNomStructure`);

      }

          
    // deleteListesRGCNomstructure

    deleteListesRGCNomstructure( ): Observable<any> {

      console.log(" deleteListesRGCNomstructure " ); 

      return this.http.delete(`${this.baseURL}/backend/operationExcel5/deleteListesRGCNomstructure`);

    }


     // createListesRGC

     createListesRGC(codeOrganisme: any, typeEntite: any, region: any, nomPrenomRGC: any, mailRGC: any ): Observable<any> {

          console.log(" createListesRGC " ); 

          let  params = new HttpParams()
            .set('codeOrganisme', codeOrganisme)
            .set('typeEntite', typeEntite)        
            .set('region', region)
            .set('nomPrenomRGC', nomPrenomRGC)
            .set('mailRGC', mailRGC);

            // console.log(" params: " + params);         

          return this.http.get(`${this.baseURL}/backend/operationExcel5/createListesRGC`, {params});

    } 


    
    // createNomStructure

    createNomStructure(region: any, nomStructure: any, typeEntite: any, codeOrganisme: any ): Observable<any> {

      console.log(" createNomStructure " ); 

      let  params = new HttpParams()
        .set('region', region)
        .set('nomStructure', nomStructure)        
        .set('typeEntite', typeEntite)
        .set('codeOrganisme', codeOrganisme);
      

        // console.log(" params: " + params);         

      return this.http.get(`${this.baseURL}/backend/operationExcel5/createNomStructure`, {params});

    } 


     // createListesRGCNomStructure

  createListesRGCNomStructure(codeOrganisme: any, typeEntite: any,region: any, nomPrenomRGC: any,mailRGC: any,
        nomStructure: any): Observable<any> {

        console.log(" createListesRGCNomStructure " ); 

        let  params = new HttpParams()
        .set('codeOrganisme', codeOrganisme)
        .set('typeEntite', typeEntite)
        .set('region', region)
        .set('nomPrenomRGC', nomPrenomRGC)
        .set('mailRGC', mailRGC)
        .set('nomStructure', nomStructure);



        // console.log(" params: " + params);         

        return this.http.get(`${this.baseURL}/backend/operationExcel5/createListesRGCNomStructure`, {params});

  } 


  
    // getListesRGC

    getListesRGC(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/operationExcel5/getListesRGC`)    

    }


      // getNomStructure

      getNomStructure(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/operationExcel5/getNomStructure`)    
  
      }

    // getListesRgcNomStructure

    getListesRgcNomStructure(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/operationExcel5/getListesRgcNomStructure`)    

    }
      



  
  

    








}




 // import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Operationexcel5ApiService {

//   constructor() { }
// }


