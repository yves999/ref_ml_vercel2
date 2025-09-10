
import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NatureDeLaRencontreInfomation } from '@sharedModels/natureDeLaRencontre.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class GererActivitesApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


 // get all data NatureDeLaRencontre

//  getAllDataNatureDeLaRencontre(): Observable<NatureDeLaRencontreInfomation> {


//   console.log('a2: ');
  

//   // return this.http.get<ApiResponse<NatureDeLaRencontreInfomation>>(
//   //   `${this.baseURL}/natureDeLaRencontre/allFieldsNatureDeLaRencontre`
//   // )
//   // .pipe(
//   //       map(response => response.data),
//   //       catchError((error) => {
//   //         console.error(error);
//   //         return throwError(() => error);
//   //       })
//   //      )



    
    
       

//  }

// getAllDataNatureDeLaRencontre

    getAllDataNatureDeLaRencontre(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre`)
      

    }


    compteurActivityCreate(ActivityCreate: any): Observable<any> {
      
      //console.log ('ActivityCreate: ', ActivityCreate );


      let  params = new HttpParams().set('ActivityCreate', ActivityCreate)

      console.log(" params: " + params); 
                                                   

      return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_2`,{params});

    }


    // compteurActivityCreate(ActivityCreate: any): Observable<any> {
      
    //   //console.log ('ActivityCreate: ', ActivityCreate );

    //   return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_2/${ActivityCreate}`);
    // }





    
    // create data  Nature_de_la_rencontre

    createData(data: any): Observable<any> {

      return this.http.post(`${this.baseURL}/backend/natureDeLaRencontre`, data);

    } 


    // delete Data Nature_de_la_rencontre

    deleteData( activite: any): Observable<any> {

      console.log ('activite: ', activite );

      return this.http.delete(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_3/${activite}`);

    }



      // update data  Nature_de_la_rencontre
      
      updateData(data: any, oldName : string): Observable<any> {

        return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/allFieldsNatureDeLaRencontre_4/${oldName}`, data);

      }

      
      // updateData2  suivi
      
      updateData2(data: any, oldName : string): Observable<any> {

        return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/updateData2/${oldName}`, data);

      }

    // updateData2  suivi
          
    delete2(data: any, oldName : string): Observable<any> {

      return this.http.put(`${this.baseURL}/backend/natureDeLaRencontre/delete2/${oldName}`, data);

    }


    
    // getRecherche

    getRecherche(): Observable<any> {

      console.log( 'getRecherche');           

      return this.http.get(`${this.baseURL}/backend/natureDeLaRencontre/getRecherche`);

    }


      // remplissageHistoriquePage 

      remplissageHistoriquePage(page: any): Observable<any> {      
            
        let  params = new HttpParams().set('page', page);

        console.log(" params: " + params);  

        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

      }   

}





// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class GererActivitesApiService {

//   constructor() { }
// }
//
