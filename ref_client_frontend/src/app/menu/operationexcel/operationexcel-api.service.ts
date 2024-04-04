// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class OperationsexcelApiService {

//   constructor() { }
// }



import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})


export class OperationsexcelApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


 
 // createArray

    createArray(identArray: any, nameArray: any): Observable<any> {

      console.log(" createArrayApi " ); 

      let  params = new HttpParams()
        .set('identArray', identArray)
        .set('nameArray', nameArray);



        console.log(" params: " + params);         

      // return this.http.post(`${this.baseURL}/backend/operationExcel/createArray`, {params});

    //  return this.http.post(this.baseURL + '/backend/operationExcel/createArray',{params});    

      return this.http.get(`${this.baseURL}/backend/operationExcel/createArray`, {params});


    } 


      // createArray

      createArray2(identArray: any, nameArray: any): Observable<any> {

        console.log(" createArrayApi2 " ); 

        let  params = new HttpParams()
          .set('identArray', identArray)
          .set('nameArray', nameArray);

          console.log(" params: " + params);         

        return this.http.get(`${this.baseURL}/backend/operationExcel/createArray2`, {params});

      } 

        // createMerge

        createArrayMerge(identArray: any, nameArray: any): Observable<any> {

          console.log(" createArrayApiMerge " ); 
  
          let  params = new HttpParams()
            .set('identArray', identArray)
            .set('nameArray', nameArray);
  
            console.log(" params: " + params);         
  
          return this.http.get(`${this.baseURL}/backend/operationExcel/createArrayMerge`, {params});
  
        } 
  


      // deleteArray

      deleteArray( ): Observable<any> {

        console.log(" deleteArrayApi " ); 

        return this.http.delete(`${this.baseURL}/backend/operationExcel/deleteArray`);

      }

      
      // deleteArray2

      deleteArray2( ): Observable<any> {

        console.log(" deleteArray2Api " ); 

        return this.http.delete(`${this.baseURL}/backend/operationExcel/deleteArray2`);

      }

        // deleteArrayMerge

        deleteArrayMerge( ): Observable<any> {

          console.log(" deleteArray2Api " ); 

          return this.http.delete(`${this.baseURL}/backend/operationExcel/deleteArrayMerge`);

        }

        
    // getAllArray

        getAllArray(): Observable<any> {

            return this.http.get(`${this.baseURL}/backend/operationExcel/getAllArray`)    

        }

     // getAllArray2

          getAllArray2(): Observable<any> {

            return this.http.get(`${this.baseURL}/backend/operationExcel/getAllArray2`)    

          }


             // getRecherche

        getRecherche(): Observable<any> {       

          console.log(" getRechercheApi " ); 
  
          return this.http.get(this.baseURL + '/backend/operationExcel/getRecherche');
  
       }









} 




