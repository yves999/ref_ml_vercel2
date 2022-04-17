import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

import { ApiResponse } from '@sharedModels/api.models';
import { Famille } from '@sharedModels/referentiel.models'

@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;

  constructor(private _http: HttpClient) {

    this.baseURL = 'http://localhost:8000/referentiel';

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
