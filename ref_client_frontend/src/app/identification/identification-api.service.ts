
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IdentificationInfomation } from '@sharedModels/identification.model';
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




 //  compteur identifiant motDePasse

 compteur(data:any): Observable<any> {

  // Initialize Params Object
  let params = new HttpParams();

  // Begin assigning parameters
  params = params.append('identifiant', data.identifiant);
  params = params.append('motDePasse', data.motDePasse);

  // return this._http.get(`${this.apiurl}`, data)

  return this.http.get(`${ this.baseURL}`,{  params: params } )

}

  
}  
