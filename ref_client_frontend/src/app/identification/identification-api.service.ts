
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ApiResponse } from '@sharedModels/api.models';

@Injectable({
  providedIn: 'root'
})
export class IdentificationApiService {


  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  checkUtilisateurExistance(data:any): Observable<Boolean> {

    // Initialize Params Object
    let params = new HttpParams();

    // Begin assigning parameters
    params = params.append('identifiant', data.identifiant);
    params = params.append('motDePasse', data.motDePasse);

    return this.http.get<ApiResponse<Boolean>>(
      `${ this.baseURL}/backend/identifiants/utilisateurExists`,
      { params: params }
    )
    .pipe(
      map(response => response.data),
      catchError((error) => {
        console.error(error);
        return throwError(() => error);
      })
    )
  }



    // getMotPasse

    getMotPasse(identifiantCible: any): Observable<any> {
      
      console.log ('identifiantCible: ', identifiantCible );

      return this.http.get(`${this.baseURL}/backend/identifiants/utilisateurMotPasse/${identifiantCible}`);

    }

 

    // sendMail

    sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
            console.log ('expediteurCibleSendMail: ', expediteurCible );

            console.log ('destinataireCibleSendMail: ', destinataireCible );

            console.log ('sujetCibleSendMail: ', sujetCible);

            console.log ('messageCibleSendMail: ', messageCible );

            return this.http.get(`${this.baseURL}/backend/identifiants/utilisateurSendMail/${expediteurCible},${destinataireCible},${sujetCible},${messageCible}`);

    }


}
