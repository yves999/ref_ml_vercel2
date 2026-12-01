import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class CommentaireApiService {

  service: any;
  baseURL: string;
  formData: any;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


   // deleteCommentairePj

   deleteCommentairePj( idCommentaire: any): Observable<any> {

        return this.http.delete(`${this.baseURL}/backend/commentaire/deleteCommentairePj/${idCommentaire}`);

  } // deleteCommentairePj

  // getRecherchCommentaireIdPj

  getRecherchCommentaireIdPj(commentaireNomPj:any,idCommentaire:any): Observable<any> {       

        let  params = new HttpParams()
        .set('commentaireNomPj', commentaireNomPj)
        .set('idCommentaire', idCommentaire)     
      
        // console.log(" params: " + params); 
      
        return this.http.get(this.baseURL + '/backend/commentaire/getRecherchCommentaireIdPj',{params});  
  
  }  // getRecherchCommentaireIdPj
  
// allFieldsCommentairePj

allFieldsCommentairePj(indCible: any): Observable<any> {

  // console.log(" indCible_allFieldsCommentairePj: " + indCible);

  let  params = new HttpParams().set('indCible', indCible);

  // console.log(" params_allFieldsCommentairePj: " + params);                                               

  return this.http.get(`${this.baseURL}/backend/commentaire/allFieldsCommentairePj`,{params});

  // return this.http.get(`${this.baseURL}/backend/commentaire/allFieldsCommentairePj/${indCible}`)

} // allFieldsCommentairePj


  
//get Email

getEmail(identifiantEdit: any): Observable<any> {      
     
  let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

  //  console.log(" params: " + params);                                              

  return this.http.get(`${this.baseURL}/backend/commentaire/getEmail`,{params});

}  //get Email

//get Nom

getNom (identifiantEdit: any): Observable<any> {      
     
  let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

  // console.log(" params: " + params);                                              

  return this.http.get(`${this.baseURL}/backend/commentaire/getNom`,{params});

} //get Nom

//get Prenom

getPrenom (identifiantEdit: any): Observable<any> {      
     
  let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

  // console.log(" params: " + params);                                              

  return this.http.get(`${this.baseURL}/backend/commentaire/getPrenom`,{params});

} //get Prenom

//get Prenom

getMaxCommentaire (): Observable<any> {      

  return this.http.get(`${this.baseURL}/backend/commentaire/getMaxCommentaire`);

}  //get Prenom

// getFileContent


// getFileContent(): Promise<Blob> {
//   return new Promise((resolve, reject) => {
//     this.http.get('C:/Users/iylo9390/Angular/ref_client_michael/ref_client_backend/src/routes/20240212_Excel.txt',
//      { responseType: 'arraybuffer' })
//       .subscribe((data: ArrayBuffer) => {
//         const blob = new Blob([data], { type: 'application/octet-stream'  });
//         resolve(blob);
//       }, error => {
//         reject(error);
//       });
//   });
// }


// createCommentaire

createCommentaire (data: any): Observable<any> {

      //  console.log ("createCommentaireDataApi : ",  data);    

       return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`,data);

}  // createCommentaire

// createCommentaire22 (fichier: File,data: any): Observable<any> {

//   // console.log ("createCommentaire22DataApi : ",  data);    


//   //  console.log ("createCommentaire22FichierApi : ",  fichier);  

//    let formData = new FormData();
//    formData.append('file', fichier, fichier.name);

   

//     // Ajoutez les données du formulaire
//     // formData.append('field1', this.formData.field1);
//     // formData.append('field2', this.formData.field2);


//     // Ajoutez les données du formulaire
//     // formData.append('field', this.formData.data);


//     formData.append('field', data);


//   //  return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire22`,formData,data);

//    return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire22/${data}`,formData);

// } 

// createCommentairePj

createCommentairePj (fichier: File,data: any): Observable<any> {

  //  console.log ("createCommentaire22DataApi : ",  data); 
  //  console.log ("createCommentaire22FichierApi : ",  fichier);  

   let formData = new FormData();
   formData.append('file', fichier, fichier.name);

   return this.http.post(`${this.baseURL}/backend/commentaire/createCommentairePj/${data}`,formData);

}  // createCommentairePj


// createCommentairePj

// createCommentairePj (data: any): Observable<any> {

//     console.log ("createCommentairePjDataApi: ",  data);  

//     return this.http.post(`${this.baseURL}/backend/commentaire/createCommentairePj`,data);

// } 

  // sendMail

  sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
        // console.log ('expediteurCibleSendMail: ', expediteurCible );

        // console.log ('destinataireCibleSendMail: ', destinataireCible );

        // console.log ('sujetCibleSendMail: ', sujetCible);

        // console.log ('messageCibleSendMail: ', messageCible );

         const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};

         return this.http.put( this.baseURL + '/backend/identifiants/mail/', email);
    
   }  // sendMail

      // getRechercheNbFichesCommNonTraitee

      getRechercheNbFichesComNonTraitee(): Observable<any> {  

        // console.log (' getRechercheNbFichesCommNonTraitee ');
      
        return this.http.get(`${this.baseURL}/backend/commentaire2/getRechercheNbFichesComNonTraitee`);
        
      }  // getRechercheNbFichesCommNonTraitee


      // uploadDataFile()

      uploadDataFile(fichier: File): Observable<any> {

          let formData = new FormData();
          formData.append('file', fichier, fichier.name);

          // console.log (' uploadDataFileFichierApi: ', fichier);

          // console.log (' fichier.name: ', fichier.name);

          // console.log (' formData: ', formData);      

          return this.http.post(`${this.baseURL}/backend/commentaire/upload/Data`, formData);

      } // uploadDataFile()

      // remplissageHistoriquePage 

      remplissageHistoriquePage(page: any): Observable<any> {      
              
        let  params = new HttpParams().set('page', page);

        // console.log(" params: " + params);  

        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

      } // remplissageHistoriquePage 



      //getNomPrenom
    
        getNomPrenom(identifiant: any): Observable<any> {

                  return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

        }  //getNomPrenom

       // remplissageJournalLog

        remplissageJournalLog(log: any): Observable<any> {      
                  
                let  params = new HttpParams().set('log', log);
                return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

        }  // remplissageJournalLog

        // getStatut

            getStatut(identifiant: any): Observable<any> {

                // console.log( 'identifiantgetStatut: ',identifiant)
                
                return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

             }  // getStatut

}





