
import { Injectable } from '@angular/core';
<<<<<<< HEAD
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';


// import { apiUrl } from '../../app.common-functions'

import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ApiResponse } from '@sharedModels/api.models';

const httpOptions = { headers : new HttpHeaders({'Content-Type' : 'application/json' }) };
=======
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IdentificationInfomation } from '@sharedModels/identification.model';
import { ApiResponse } from '@sharedModels/api.models';



>>>>>>> backup

@Injectable({
  providedIn: 'root'
})
<<<<<<< HEAD

export class IdentificationApiService {

  // private mailUrl = '${this.baseURL}/backend/identifiants/utilisateurSendMail';

  // private mailUrl =  apiUrl() + '/api/sendMail'; // URL to web api


  private mailUrl =   '/api/sendMail'; // URL to web api

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {

=======
export class IdentificationApiService {


  service: any;
  baseURL: string;
  
  constructor(private http: HttpClient) {
  
>>>>>>> backup
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

<<<<<<< HEAD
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

 
   
  // // UPDATE Famille_Archive
  
  // updateData_Famille_Archive(data: any, familleArchive : string): Observable<any> {


  //   //console.log ('Famille_Archive_4: ', familleArchive);

  //   return this.http.put(`${this.baseURL}/backend/identicateurs/indicateur_Famille_Archive/${familleArchive}`, data);

  // }




    // sendMail

    sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
            console.log ('expediteurCibleSendMail: ', expediteurCible );

            console.log ('destinataireCibleSendMail: ', destinataireCible );

            console.log ('sujetCibleSendMail: ', sujetCible);

            console.log ('messageCibleSendMail: ', messageCible );

            // const email = {to: expediteurCible, subject: sujetCible, htmlbody: messageCible};

            const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};



             // return this.http.put(`${this.baseURL}/backend/identifiants/mail/${expediteurCible},${destinataireCible},${sujetCible},${messageCible}`, email);

             return this.http.put( this.baseURL + '/backend/identifiants/mail/', email);
        
    }

   




    


}
=======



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
>>>>>>> backup
