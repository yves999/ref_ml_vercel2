
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PartenaireInfomation } from '@sharedModels/partenaire.model';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class PartenairesApiService {

  service: any;
  baseURL: string;
  updateData_Indicateur_2: any;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  getPartenaireInfomation(societeId: number): Observable<PartenaireInfomation> {
    return this.http.get<ApiResponse<PartenaireInfomation>>(
      `${this.baseURL}/partenaires/allFieldsOfPartenaire/${societeId}`
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

  updateDataIndicateur(data: any, societeId : number): Observable<Object> {

    console.log ('societeId: ', societeId);


    console.log ('data: ', data);


    return this.http.put(
      `${this.baseURL}/partenaires/${societeId}`, data
    )
  }



}


