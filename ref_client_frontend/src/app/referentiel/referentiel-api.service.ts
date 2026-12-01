import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@sharedModels/api.models';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
import { catchError, debounceTime, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;


constructor(private http: HttpClient) {

  const BACKEND_PORT = environment.backendConfiguration.PORT;
  const BACKEND_HOST = environment.backendConfiguration.HOST;

  this.baseURL = environment.production
    ? ''
    : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  console.log('[API] Backend URL:', this.baseURL || '(domaine courant)');

}




  // constructor(private http: HttpClient) {

  //   let BACKEND_PORT = environment.backendConfiguration.PORT;
  //   let BACKEND_HOST = environment.backendConfiguration.HOST;

  //   this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  // }

  getArborescenceData(): Observable<Famille[]> {
    // console.log('get arborescence data');

    return this.http.get<ApiResponse<Famille[]>>(
      `${this.baseURL}/backend/societes/societesParFamille`,
    )
    .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
    )
  }

  getSocietesParId(): Observable<SocietesParId> {
    return this.http.get<ApiResponse<SocietesParId>>(
      `${this.baseURL}/backend/societes/societesParId`,
    )
      .pipe(
        map(response => response.data),
        debounceTime(200),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }


    remplissageHistoriquePage(page: any): Observable<any> {      
          
      let  params = new HttpParams().set('page', page);

      // console.log(" params: " + params);  

      return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

    } // remplissageHistoriquePage 






}

