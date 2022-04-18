import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@sharedModels/api.models';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;

  constructor(private _http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}/societes`;

  }

  getArborescenceData(): Observable<ApiResponse<Famille[]>> {

    return this._http.get<ApiResponse<Famille[]>>(
      `${this.baseURL}/societesParFamille`,
      )
      .pipe(
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
    )
  }

  storeSocietesParId(): Observable<ApiResponse<SocietesParId>> {
    return this._http.get<ApiResponse<SocietesParId>>(
      `${this.baseURL}/societesParId`,
    )
      .pipe(
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }
}

