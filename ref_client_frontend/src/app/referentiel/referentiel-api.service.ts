import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;

  constructor(private _http: HttpClient) {

    this.baseURL = 'http://localhost:8000/referentiel';

  }

  getArborescenceData(): Observable<Object> {

    return this._http.get<any>(
      `${this.baseURL}/societesParFamille`,
    )
  }
}
