import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@sharedModels/api.models';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
import { BehaviorSubject, catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;
  societesByIdSource = new BehaviorSubject<SocietesParId>({});
  societesByID = this.societesByIdSource.asObservable();

  constructor(private http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}/societes`;

  }

  getArborescenceData(): Observable<Famille[]> {

    return this.http.get<ApiResponse<Famille[]>>(
      `${this.baseURL}/societesParFamille`,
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
      `${this.baseURL}/societesParId`,
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

  storeSocietesById(societesById: SocietesParId): void {
    this.societesByIdSource.next(societesById);
  }
}

