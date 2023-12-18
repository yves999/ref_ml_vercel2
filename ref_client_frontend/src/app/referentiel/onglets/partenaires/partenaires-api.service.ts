
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PartenaireInfomation } from '@sharedModels/partenaire.models';
import { ApiResponse } from '@sharedModels/api.models';



// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { ApiResponse } from '@sharedModels/api.models';
// import { ContactPartenaire, CreatedContactPartenaireOutput } from '@sharedModels/contactPartenaire.models';
// import { catchError, map, Observable, throwError } from 'rxjs';
// import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PartenairesApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  getPartenaireInfomation(societeId: number): Observable<PartenaireInfomation> {
    return this.http.get<ApiResponse<PartenaireInfomation>>(
      `${this.baseURL}/backend/partenaires/allFieldsOfPartenaire/${societeId}`
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

  updatePartenaireInfomation(
    partenaireInformation: PartenaireInfomation,
    societeId : number): Observable<Object> {
    return this.http.put(
      `${this.baseURL}/backend/partenaires/fieldsOfPartenaire/${societeId}`, partenaireInformation
    )
  }

 //getFamille

 getFamille(idcible: any): Observable<any> {

      console.log( 'idcible: ',idcible)      
      return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

}

 //getSociete

 getSociete(idcible: any): Observable<any> {

  console.log( 'idcible: ',idcible)      
  return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

}



  
    //getStatut

    getStatut(identifiant: any): Observable<any> {

      console.log( 'identifiantgetStatut: ',identifiant)
      
      return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
    }


    
   //getContratPartenaire

    getContratPartenaire(identifiantCible: any): Observable<any> {
          
         console.log ('identifiantCiblegetContratPartenaire: ', identifiantCible );

         return this.http.get(`${this.baseURL}/backend/partenaires/getContratPartenaire/${identifiantCible}`);

    }


    // getAllEmail()

    getAllEmail(): Observable<any> {
      return this.http.get(`${this.baseURL}/backend/partenaires/getAllEmail`)
    }

     // getEmailContactsDsiDg

     getEmailContactsDsiDg(identifiantCible: any): Observable<any> {
          
          console.log ('identifiantCiblegetEmailContactsDsiDg: ', identifiantCible );

          return this.http.get(`${this.baseURL}/backend/partenaires/getEmailContactsDsiDg/${identifiantCible}`);

      }





    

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
