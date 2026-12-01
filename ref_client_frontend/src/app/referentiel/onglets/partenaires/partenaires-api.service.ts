
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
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

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  
  // getRecherchIndicateursIdPj

 getRecherchIndicateursIdPj(indicateursNomPj:any,idIndicateurs:any): Observable<any> {       

      // console.log(" indicateursNomPj: " + indicateursNomPj); 
      // console.log("idIndicateurs: " + idIndicateurs); 

  let  params = new HttpParams()
  .set('indicateursNomPj', indicateursNomPj)
  .set('idIndicateurs', idIndicateurs)

  // console.log(" params: " + params); 

  return this.http.get(this.baseURL + '/backend/partenaires/getRecherchIndicateursIdPj',{params});   

} // getRecherchIndicateursIdPj

// this.service.createIndicateursPj(file, this.selectedSocieteId).subscribe

// createIndicateursPj

    createIndicateursPj (fichier: File,data: any): Observable<any> {

        console.log ("createIndicateursPjApi : ",  data);   

        let formData = new FormData();
        formData.append('file', fichier, fichier.name);

        return this.http.post(`${this.baseURL}/backend/partenaires/createIndicateursPj/${data}`,formData);

    } // createIndicateursPj


 // allFieldsIndicateursPj

allFieldsIndicateursPj(indCible: any): Observable<any> {

  // console.log(" indCible_allFieldsIndicateursPj: " + indCible);

  let  params = new HttpParams().set('indCible', indCible);

  // console.log(" params_allFieldsIndicateursPj: " + params);                                               

  return this.http.get(`${this.baseURL}/backend/partenaires/allFieldsIndicateursPj`,{params});

}   // allFieldsIndicateursPj

  // getPartenaireInfomation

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
  } // getPartenaireInfomation


  // updatePartenaireInfomation

  updatePartenaireInfomation(
    partenaireInformation: PartenaireInfomation,
    societeId : number): Observable<Object> {

      // console.log( 'societeId: ',societeId)      

    return this.http.put(
      `${this.baseURL}/backend/partenaires/fieldsOfPartenaire/${societeId}`, partenaireInformation
    )

  } // updatePartenaireInfomation

  // deletePartenaireInfomation2

  deletePartenaireInfomation2(
   
    societeId : number): Observable<Object> {

      // console.log( 'societeId_ deletePartenaireInfomation2Api: ',societeId)  ;

    return this.http.delete(
      `${this.baseURL}/backend/partenaires/fieldsOfPartenaire2/${societeId}`
    )
  } // deletePartenaireInfomation2

 // getFamille

 getFamille(idcible: any): Observable<any> {

      // console.log( 'idcible: ',idcible)  

      return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

}  // getFamille2

getFamille2(idcible: any): Observable<any> {

  console.log( 'idcible: ',idcible)      
  
    // return this.http.get(`${this.baseURL}/backend/partenaires/getInformationPartenaire/${indCible}`);
  return this.http.get(`${this.baseURL}/backend/partenaires/getFamille2/${idcible}`);

}  // getFamille2

// getInformationPartenaire

getInformationPartenaire(idcible: any): Observable<any> {

    // console.log( 'idcible: ',idcible)      
    
    return this.http.get(`${this.baseURL}/backend/partenaires/getInformationPartenaire/${idcible}`);

} // getInformationPartenaire

 // getSociete

 getSociete(idcible: any): Observable<any> {

  // console.log( 'idcible: ',idcible)      

  return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

}  // getSociete
  
  // getStatut

    getStatut(identifiant: any): Observable<any> {

      // console.log( 'identifiantgetStatut: ',identifiant)
      
      return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

    }  // getStatut
    
   // getContratPartenaire

    getContratPartenaire(identifiantCible: any): Observable<any> {
          
        //  console.log ('identifiantCiblegetContratPartenaire: ', identifiantCible );

         return this.http.get(`${this.baseURL}/backend/partenaires/getContratPartenaire/${identifiantCible}`);

    } // getContratPartenaire

     // getEmailContactsDsiDg

     getEmailContactsDsiDg(identifiantCible: any): Observable<any> {
          
          // console.log ('identifiantCiblegetEmailContactsDsiDg: ', identifiantCible );

          return this.http.get(`${this.baseURL}/backend/partenaires/getEmailContactsDsiDg/${identifiantCible}`);

      }  // getEmailContactsDsiDg

    // sendMail

    sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
              
      // console.log ('expediteurCibleSendMail: ', expediteurCible );

      // console.log ('destinataireCibleSendMail: ', destinataireCible );

      // console.log ('sujetCibleSendMail: ', sujetCible);

      // console.log ('messageCibleSendMail: ', messageCible );

      // const email = {to: expediteurCible, subject: sujetCible, htmlbody: messageCible};

      const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};

      // return this.http.put(`${this.baseURL}/backend/identifiants/mail/${expediteurCible},${destinataireCible},${sujetCible},${messageCible}`, email);

      return this.http.put( this.baseURL + '/backend/identifiants/mail/', email);

    } // sendMail

   
      // uploadDataFile()

      uploadDataFile(fichier: File): Observable<any> {

        let formData = new FormData();
        formData.append('file', fichier, fichier.name);

          // console.log (' fichier_uploadDataFile: ', fichier);

        // console.log (' fichier.name: ', fichier.name);

        // console.log (' formData: ', formData);      

        return this.http.post(`${this.baseURL}/backend/partenaires/upload/Data`, formData);

    } // uploadDataFile()   

      // getAllEmail()

      getAllEmail(): Observable<any> {
        return this.http.get(`${this.baseURL}/backend/partenaires/getAllEmail`)
      }     // getAllEmail()

  // getIdentifiant

  getIdentifiant(societe: any): Observable<any> {
      
    // console.log ('societe: ', societe );
  
    return this.http.get(`${this.baseURL}/backend/partenaires/getIdentifiant/${societe}`);

 }   // getIdentifiant

   // getRechercheNbPiecesJointes

   getRechercheNbPiecesJointes(id: number): Observable<any> {  

    // console.log ("id: ", id);
  
    return this.http.get(`${this.baseURL}/backend/partenaires/getRechercheNbPiecesJointes/${id}`);
    
  }  // getRechercheNbPiecesJointes

// deletePieceJointe

deletePieceJointe( fichier: any): Observable<any> {

    //  console.log ('fichier: ', fichier );

     return this.http.delete(`${this.baseURL}/backend/partenaires/deletePieceJointe/${fichier}`);

} // deletePieceJointe



    // getRecherche

    getRecherche(societeId: number): Observable<any> {

      // console.log( 'societeId: ',societeId)      

      return this.http.get(`${this.baseURL}/backend/partenaires/getRecherche/${societeId}`);

    } // getRecherche

    // getDateActu

      getDateActu(idcible: any): Observable<any> {

        // console.log( 'idcible: ',idcible)   

        return this.http.get(`${this.baseURL}/backend/partenaires/getDateActu/${idcible}`);

    } // getDateActu

    // getMessageActu

    

    getMessageActu(idcible: any): Observable<any> {

      // console.log( 'idcible: ',idcible) 

      return this.http.get(`${this.baseURL}/backend/partenaires/getMessageActu/${idcible}`);

    }  // getMessageActu
    
        
     // remplissageHistoriquePage 

      remplissageHistoriquePage(page: any): Observable<any> {      
            
        let  params = new HttpParams().set('page', page);

        // console.log(" params: " + params);  

        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

      } // remplissageHistoriquePage 

      // remplissageJournalLog

      remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);
          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

      }   // remplissageJournalLog

      // getNomPrenom
 
      getNomPrenom(identifiant: any): Observable<any> {

              return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

      } // getNomPrenom

} // export class PartenairesApiService
