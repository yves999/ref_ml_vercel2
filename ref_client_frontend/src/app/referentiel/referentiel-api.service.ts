import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

import { ApiResponse } from '@sharedModels/api.models';
import { Famille } from '@sharedModels/referentiel.models'
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;

  constructor(private _http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}/referentiel`;

  }

  getArborescenceData(): Observable<ApiResponse<Famille[]>> {

    return this._http.get<ApiResponse<Famille[]>>(
      `${this.baseURL}/societesParFamille`,
    )
      .pipe(
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        }
      )
    )
  }
}
