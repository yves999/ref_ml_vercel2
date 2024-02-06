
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

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  
//get Email

getEmail(identifiantEdit: any): Observable<any> {      
     
  let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

  console.log(" params: " + params); 
                                              

  return this.http.get(`${this.baseURL}/backend/commentaire/getEmail`,{params});

}


//get Nom

getNom (identifiantEdit: any): Observable<any> {      
     
  let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

  console.log(" params: " + params); 
                                              

  return this.http.get(`${this.baseURL}/backend/commentaire/getNom`,{params});

}

//get Prenom

getPrenom (identifiantEdit: any): Observable<any> {      
     
  let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

  console.log(" params: " + params); 
                                              

  return this.http.get(`${this.baseURL}/backend/commentaire/getPrenom`,{params});

}



// createCommentaire

 createCommentaire (data: any,data2: any): Observable<any> {


  // this.service.uploadDataFile(this.fileToLoad).subscribe({

  //   next: (event: any) => {}  

  // })  

    //   this.service.createCommentaire(this.commentaireForm.value).subscribe((res: resultCommentaire) => {
    //     this.onAnnuler();
    // })

     console.log ("data: ",  data)


    //  console.log ("data2: ",  data2)

     

      // let formData = new FormData();
      // formData.append('file', data2, data2.name);

      // console.log ("formData: ",  formData)


  // return this.http.post<any>( this.baseUrl + '/upload/rtcData', data + formData );

    return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`,  data );

  } 


      // sendMail

   sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
        console.log ('expediteurCibleSendMail: ', expediteurCible );

        console.log ('destinataireCibleSendMail: ', destinataireCible );

        console.log ('sujetCibleSendMail: ', sujetCible);

        console.log ('messageCibleSendMail: ', messageCible );

        const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};


         return this.http.put( this.baseURL + '/backend/identifiants/mail/', email);
    
   }

      // getRechercheNbFichesCommNonTraitee


      getRechercheNbFichesComNonTraitee(): Observable<any> {  

        console.log (' getRechercheNbFichesCommNonTraitee ');
      
        return this.http.get(`${this.baseURL}/backend/commentaire2/getRechercheNbFichesComNonTraitee`);
        
      }


      uploadDataFile(fichier: File): Observable<any> {

          let formData = new FormData();
          formData.append('file', fichier, fichier.name);

          console.log (' fichier: ', fichier);

          console.log (' fichier.name: ', fichier.name);

          console.log (' formData: ', formData);      

          return this.http.post(`${this.baseURL}/backend/commentaire/upload/Data`, formData);

      } // uploadDataFile()



}













// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class CommentaireApiService {

//   constructor() { }
// }
