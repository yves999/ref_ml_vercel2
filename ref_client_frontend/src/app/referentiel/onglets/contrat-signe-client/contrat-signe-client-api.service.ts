
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ContratSigneClientInfomation, CreatedContratSigneClientOutput } from '@sharedModels/contratSigneClient.models';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class ContratSigneClientApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }



  getContratSigneClientInfomation(societeId: number): Observable<ContratSigneClientInfomation[]> {

      console.log ("societeId: ", societeId)

       return this.http.get<ApiResponse<ContratSigneClientInfomation[]>>(
        `${this.baseURL}/contratSigneClient/allFieldsOfContratSigneClient/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
  }

 
  deleteContratSigneClient(contratSigneClientId: number): Observable<Object>  {

    console.log ("contratSigneClientId: ", contratSigneClientId)

    return this.http.delete(
      `${this.baseURL}/contratSigneClient/${contratSigneClientId}`
    )
  }


  // updateContratSigneClient(contratSigneClientId: number, updatedContratSigneClient: ContratSigneClientInfomation): Observable<Object> {
  //   return this.http.put(
  //     `${this.baseURL}/ContratSigneClient/${contratSigneClientId}`, updatedContratSigneClient
  //   )
  // }



  // updateContact(contactId: number, updatedContact: ContactPartenaire): Observable<Object> {
  //   return this.http.put(
  //     `${this.baseURL}/contactsPartenaires/${contactId}`, updatedContact
  //   )
  // }



  updateContratSigneClient(contratSigneClientId: number, updatedContratSigneClient: ContratSigneClientInfomation): Observable<Object> {

      console.log("T2642: ");
      console.log("T2643: ");
      console.log("T2644: ",contratSigneClientId);
    //   return this.http.post(
    //               `${this.baseURL}/ContratSigneClient/2/${contratSigneClientId}`, updatedContratSigneClient
    // )
       return this.http.put(
      `${this.baseURL}/contratSigneClient/${contratSigneClientId}`, updatedContratSigneClient
    )

  }



  createContratSigneClient(newContratSigneClient: ContratSigneClientInfomation): Observable<number> {

    return this.http.post<ApiResponse<CreatedContratSigneClientOutput>>(
      `${this.baseURL}/contratSigneClient`, newContratSigneClient
    )
      .pipe(
        map(response => response.data.createdContratSigneClientId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }




}








// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ContratSigneClientApiService {

//   constructor() { }
// }
