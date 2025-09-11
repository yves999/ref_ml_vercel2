
import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})


export class Commentaire3ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }


  
// allFieldsCommentairePj

allFieldsCommentairePj(indCible: any): Observable<any> {

  return this.http.get(`${this.baseURL}/backend/commentaire3/allFieldsCommentairePj/${indCible}`)

}


// getRecherchCommentaireIdPj



// getRecherchCommentaireIdPj(commentaireNomPj:any): Observable<any> {       

//   console.log(" commentaireNomPj: " + commentaireNomPj); 
//   // console.log(" idCommentaire: " + idCommentaire); 


//   // let  params = new HttpParams()
//   // .set('commentaireNomPj', commentaireNomPj)
//   // .set('idCommentaire', idCommentaire)


//   // console.log(" params: " + params); 

//   // return this.http.get(this.baseURL + '/backend/commentaire3/getRecherchCommentaireIdPj',{params});

//   return this.http.get(this.baseURL + '/backend/commentaire3/getRecherchCommentaireIdPj');

// }


getRecherchCommentaireIdPj(commentaireNomPj:any,idCommentaire:any): Observable<any> {       

  console.log(" commentaireNomPj: " + commentaireNomPj); 
  console.log(" idCommentaire: " + idCommentaire); 


  let  params = new HttpParams()
  .set('commentaireNomPj', commentaireNomPj)
  .set('idCommentaire', idCommentaire)


  console.log(" params: " + params); 

  return this.http.get(this.baseURL + '/backend/commentaire3/getRecherchCommentaireIdPj',{params});

  // return this.http.get(this.baseURL + '/backend/commentaire3/getRecherchCommentaireIdPj');

}

  // getInformationCommentaire

      getInformationCommentaire(indCible: any): Observable<any> {  

          console.log ('indCible: ', indCible );
      
          return this.http.get(`${this.baseURL}/backend/commentaire3/getInformationCommentaire/${indCible}`);
      
      }

      // getInformationCommentaire2
      
      // getInformationCommentaire2(indCible: any): Observable<any> {  

      //   console.log ('indCible: ', indCible );
    
      //   return this.http.get(`${this.baseURL}/backend/commentaire3/getInformationCommentaire2/${indCible}`);
    
      // }


    //getInformationCommentaireIdentifiant2

    getInformationCommentaireIdentifiant2 (identifiantEdit: any): Observable<any> {      
        
      let  params = new HttpParams().set('identifiantEdit', identifiantEdit);

      console.log(" params: " + params); 
                                                  

      return this.http.get(`${this.baseURL}/backend/commentaire3/getInformationCommentaireIdentifiant2`,{params});

    }


        // modifCommentaire
          
    modifCommentaire(data: any, id:any): Observable<any> {

      console.log(" data: " + data); 

      console.log(" id: " + id); 

      return this.http.put(`${this.baseURL}/backend/commentaire3/modifCommentaire/${id}`, data);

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


            
        // remplissageHistoriquePage 

        remplissageHistoriquePage(page: any): Observable<any> {      
              
          let  params = new HttpParams().set('page', page);

          console.log(" params: " + params);  

          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

        } // remplissageHistoriquePage 





}





