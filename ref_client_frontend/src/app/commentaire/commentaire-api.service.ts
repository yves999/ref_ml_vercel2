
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


// getFileContent


getFileContent(): Promise<Blob> {
  return new Promise((resolve, reject) => {
    this.http.get('C:/Users/iylo9390/Angular/ref_client_michael/ref_client_backend/src/routes/20240212_Excel.txt',
     { responseType: 'arraybuffer' })
      .subscribe((data: ArrayBuffer) => {
        const blob = new Blob([data], { type: 'application/octet-stream'  });
        resolve(blob);
      }, error => {
        reject(error);
      });
  });
}





// createCommentaire



createCommentaire (data: any,data2: File): Observable<any> {

     console.log ("data: ",  data);
    
     let formData = new FormData();
     formData.append('file', data2, data2.name);

    
     console.log ("formData: ",  formData);

    
     
     
    // let  params = new HttpParams().set('formData', formData);
  

      
   

       return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`,data);

      //  return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`,data);

      //  return this.http.post(`${this.baseURL}/backend/commentaire/testCommentaire`, formData, data);

      //  return this.http.post(`${this.baseURL}/backend/commentaire/testCommentaire`, formData);


  } 



//   createCommentaire (data: any,data2: any): Observable<any> {



//     console.log ("data: ",  data);


//     console.log ("data.selectedFile: ",  data.selectedFile);

    


//     console.log ("data2: ",  data2);

    

//      let formData = new FormData();
//      formData.append('file', data2, data2.name);

//      data.selectedFile = formData;

//      console.log ("formData: ",  formData);

//      console.log ("data.selectedFile3: ",  data.selectedFile);

//      console.log ("data3: ",  data);


  

//    return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`,  data );

//  } 









// createCommentaire JF

//  createCommentaire (fileToLoad: File,   selectedIdentifiant: string,
//     selectedEmail: string,
//     selectedNom: string,
//     selectedPrenom: string,
//     selectedFamille: string,
//     selectedSociete: string,
//     selectedComment: string,
//     selectedType: string,
//     selectedChoix: string,
//       ): Observable<any> {


   
//       console.log ('fileToLoad: ', fileToLoad );

//       console.log ('selectedEmail: ', selectedEmail );



//         let formData = new FormData();
//         // formData.append('file', fileToLoad, fileToLoad.name);

//         // formData.append('selectedIdentifiant', selectedIdentifiant); 
//         // formData.append('selectedEmail', selectedEmail); 
//         // formData.append('selectedNom',selectedNom ); 
//         // formData.append('selectedPrenom',selectedPrenom ); 
//         // formData.append('selectedFamille',selectedFamille ); 
//         // formData.append('selectedSociete', selectedSociete); 
//         // formData.append('selectedComment',selectedComment ); 
//         // formData.append('selectedType',selectedType ); 
//         // formData.append('selectedChoix',selectedChoix ); 

//         formData.append('file', fileToLoad);

      

//       console.log (formData );

  

//       return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`, formData);

// } 
      
      // let formData = new FormData();
      // formData.append('file', data, data);





      //  console.log ("formData: ",  formData)

      // console.log ("data.selectedFile.Blob: ",  data.selectedFile.Blob);

      // console.log ("data.selectedFile.file: ",  data.selectedFile.file);

      // console.log ("data.selectedFile: ",  data.selectedFile);

      // console.log ("data.selectedFile.arrayBuffer: ",  data.selectedFile.arrayBuffer);


      // console.log ("data.selectedFile: ",  data.selectedFile);

      // console.log ("data.selectedFile.name: ",  data.selectedFile.name);

      // console.log ("data.selectedFile.blob: ",  data.selectedFile.blob);


      
      // let formData = new FormData();
      // formData.append('file', data.selectedFile, data.selectedFile.name);

      // data.selectedFile = formData;


      // console.log ("formData: ",  formData);


      // console.log ("data.selectedFile2: ",  data.selectedFile);

      // let formData3 = new FormData();
      // formData3.append('blob', data.selectedFile, data.selectedFile.name);

      // data.selectedFile = formData3;

      // console.log ("data.selectedFile3: ",  data.selectedFile);
      

      // console.log ("data: ",  data);
      // console.log ("data3: ",  data);


  // return this.http.post<any>( this.baseUrl + '/upload/rtcData', data + formData );

    // return this.http.post(`${this.baseURL}/backend/commentaire/createCommentaire`,  data );

   

   

 


      // sendMail

   sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
        // console.log ('expediteurCibleSendMail: ', expediteurCible );

        // console.log ('destinataireCibleSendMail: ', destinataireCible );

        // console.log ('sujetCibleSendMail: ', sujetCible);

        // console.log ('messageCibleSendMail: ', messageCible );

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

          // console.log (' fichier: ', fichier);

          // console.log (' fichier.name: ', fichier.name);

          // console.log (' formData: ', formData);      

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
