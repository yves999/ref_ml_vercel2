

import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule  } from '@angular/forms';
// import { FileService } from './file.service';

// import { FormControl, FormGroup } from '@angular/forms'

import { CommentaireApiService } from './commentaire-api.service';
import {  Router } from '@angular/router';



interface CommentaireBackendData {
  commentaire:string;
}


interface resultCommentaire{
  data: CommentaireBackendData[];
  message: string;
}


@Component({
  selector: 'app-commentaire',
  templateUrl: './commentaire.component.html',
  styleUrls: ['./commentaire.component.scss']
})

// @ngModule({


//   imports: [

//             ReactiveDormsModule
//  ]
// })


export class CommentaireComponent implements OnInit {

        commentaireBackendData: CommentaireBackendData[] =[];

        successmsg: string = "";
        errormsg: string = "";

        identifiantEdit:  any;

        familleEdit:  any;

        societeEdit:  any;

        editNbFichesCommNonTraitee :any;

        fileLabel       = 'fileSelect';

       fichier : Blob | undefined ;

     


               
        expediteur: string = "noreply-ph@beta.pole-emploi.fr";
        destinataire: string = " ";   
        sujet: string = "Accusé de réception de votre message";
        message: string | undefined ;
        message2: string | undefined ;

        commentaireForm = new FormGroup({
          'selectedIdentifiant': new FormControl('', Validators.required),
          'selectedEmail': new FormControl('', Validators.required),
          'selectedNom': new FormControl('', Validators.required),
          'selectedPrenom': new FormControl('', Validators.required),
          'selectedFamille': new FormControl('', Validators.required),
          'selectedSociete': new FormControl('', Validators.required),
          'selectedComment': new FormControl('', Validators.required), 
          // 'selectedFile':  new Blob,
          'selectedType': new FormControl('', Validators.required),
          'selectedChoix': new FormControl('', Validators.required),
          // 'selectedFile': new FormControl<ArrayBuffer>('', Validators.required),
          //  'selectedFile': new FormControl<Blob>('', Validators.required),
           'selectedFile': new FormControl('', Validators.required)  
          //  'selectedFile': new FormControl(null)
        }); 

        bioSection = new FormGroup({
          firstName: new FormControl(''),

          // lastName: new FormControl<string>(''),
           age: new FormControl(null)

        });

        
        //  control = new FormControl<number>('', Validators.required);

        //  let fc = new FormControl<string|null>(null);
        

        Chaine_T: string = "";
        T2: string = "";
 

        I: number = 0;
        J: number = 0;

        emailT: string = "";
        router: any;
        rechercheBackendData2: any;      

        // fileToLoad: File | undefined;

        fileToLoad!: File;

        fileSet         = false;

       

        constructor(private service: CommentaireApiService) { }

        ngOnInit(): void {


          console.log ('fileLabel: ', this.fileLabel);
      

          this.identifiantEdit = localStorage.getItem('identifiantEdit');
          console.log ('identifiantEdit: ', this.identifiantEdit);
          this.commentaireForm.controls['selectedIdentifiant'].setValue(this.identifiantEdit);


          this.familleEdit = localStorage.getItem('familleEdit');
          console.log ('familleEdit: ', this.familleEdit);
          this.commentaireForm.controls['selectedFamille'].setValue(this.familleEdit);



          this.societeEdit = localStorage.getItem('societeEdit');
          console.log ('societeEdit: ', this.societeEdit);
          this.commentaireForm.controls['selectedSociete'].setValue(this.societeEdit);

          // this.router.navigate(['/commentaire']).then(() => { window.location.reload(); });
          

          // window.location.reload();


          // getRechercheNbFichesComNonTraitee
          
      this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
        this.rechercheBackendData2 = res.data[0].compteur;
        console.log ('res.data.compteur: ', res.data[0].compteur);


          localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  

          this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
          console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

      })



//get Email

          this.service.getEmail(this.identifiantEdit).subscribe((res: any) => {
                  
              this.commentaireForm.controls['selectedEmail'].setValue(res.data[0].email);

              console.log ('res.data[0].email: ', res.data[0].email);

              this.emailT = res.data[0].email;

           })          
           
 //get Nom

          this.service.getNom(this.identifiantEdit).subscribe((res: any) => {
                  
              this.commentaireForm.controls['selectedNom'].setValue(res.data[0].nom);

              console.log ('res.data[0].nom: ', res.data[0].nom);

          })

 //get Prenom

          this.service.getPrenom(this.identifiantEdit).subscribe((res: any) => {
                  
            this.commentaireForm.controls['selectedPrenom'].setValue(res.data[0].prenom);

            console.log ('res.data[0].nomprenom: ', res.data[0].prenom);

          })




          
          

        }
        
        onFileSelect3(fileData: any): void {
          if (fileData.target.files) {
              this.fileSet = true;
              const fileToLoad = fileData.target.files[0];
              
              console.log('onFileSelect:');
              console.log('fileToLoad.type:', fileToLoad?.type);
              console.log('fileToLoad.name:', fileToLoad?.name);
              console.log('fileToLoad.contenu:', fileToLoad);
      
              // Lecture du contenu du fichier
              const reader = new FileReader();
              reader.onload = (event) => {
                  // Le contenu binaire est dans event.target.result

                  // const fileContent = fileData.target.files[0] as ArrayBuffer;

                  const fileContent = this.fileToLoad;
                  
                  // assets/20240212_sendMail.txt

                  // console.log('fileContent :', fileContent );

                  // Ajout du contenu binaire au formulaire
                  this.commentaireForm.controls['selectedFile'].setValue(fileContent);

                  console.log('selectedFile :', this.commentaireForm.controls['selectedFile'] );

              };
              // Lecture du fichier en tant que binaire
              reader.readAsArrayBuffer(fileToLoad);
      
              this.commentaireForm.controls['selectedType'].setValue(fileToLoad?.type);

              

          }
      }
      
      
        
        

        onFileSelect(fileData: any): void { this.fileSet = true; this.fileToLoad = fileData.target.files[0];
        
             console.log (' onFileSelect: ');
             console.log(this.fileToLoad);
                  
              // this.commentaireForm.controls['selectedFile'].setValue(this.fileToLoad.arrayBuffer);

              this.commentaireForm.controls['selectedFile'].setValue(this.fileToLoad);

              this.commentaireForm.controls['selectedType'].setValue(this.fileToLoad?.type);            

              // console.log ('fileToLoad: ', this.fileToLoad);

              console.log ('this.fileToLoad.type: ', this.fileToLoad?.type);  

              console.log ('this.fileToLoad.name: ', this.fileToLoad.name);  

              console.log ('fileToLoad.contenu: ', this.fileToLoad.arrayBuffer);    

              
              
              // const reader = new FileReader();

              // let fileContent: string | null = null ;

              // reader.onload = events=>{fileContent = reader.result as string};

       

              //  reader.readAsText(this.fileToLoad);


              // console.log ('fileContent: ' ,fileContent);

              // console.log ('fileData: ' , fileData);
  
              
        
        } 

          
        




        onValider() {


             
              if ((this.commentaireForm.controls['selectedFamille'].value ===  null) || (this.commentaireForm.controls['selectedFamille'].value ===  '') ) {
                alert( " Partenaire et Intitulé du contrat manquants");
                return;
              }

              if ((this.commentaireForm.controls['selectedSociete'].value ===  null) || (this.commentaireForm.controls['selectedSociete'].value ===  '') ) {
                alert( " Partenaire et Intitulé du contrat manquants");
                return;
              }

              if ((this.commentaireForm.controls['selectedComment'].value ===  null) || (this.commentaireForm.controls['selectedComment'].value ===  '') ) {
                alert( " Commentaire manquant");
                return;
              }


              // console.log ('this.fileToLoad2: ', this.fileToLoad);   

           

              
              if (this.fileToLoad ) {


                  this.service.uploadDataFile(this.fileToLoad).subscribe({

                    next: (event: any) => {}  

                  })   
                }

         
                // const fileContent: Blob =  this.service.getFileContent();
                //     // Faites ce que vous voulez avec le contenu du fichier ici
                //     console.log("Contenu du fichier:", fileContent);
                 
                

           

              //  console.log ('selectedChoix: ', this.commentaireForm.controls['selectedChoix'].value)
              

              // this.Apostrophe(this.commentaireForm.controls['selectedComment'].value);
              // this.commentaireForm.controls['selectedComment'].setValue(this.Chaine_T);              
            

             console.log (' createCommentaire ')
           

              this.successmsg = "La fiche 'Commentaire' concernée  est  créée"

              this.service.createCommentaire(this.commentaireForm.value,this.fileToLoad).subscribe((res: resultCommentaire) => {
                this.onAnnuler();
              })

              // this.onAnnuler();


    // console.log (' jf ')
              
              
              // this.service.createCommentaire(this.fileToLoad,
              //      this.commentaireForm.controls['selectedIdentifiant'].value,
              //      this.commentaireForm.controls['selectedEmail'].value,
              //      this.commentaireForm.controls['selectedNom'].value,
              //      this.commentaireForm.controls['selectedPrenom'].value,
              //      this.commentaireForm.controls['selectedFamille'].value,
              //      this.commentaireForm.controls['selectedSociete'].value,
              //      this.commentaireForm.controls['selectedComment'].value,
              //      this.commentaireForm.controls['selectedType'].value,
              //      this.commentaireForm.controls['selectedChoix'].value                    
                
              //   ).subscribe((res: resultCommentaire) => {
              //               this.onAnnuler();
              //   })

              alert( " La fiche 'Commentaire' concernée  est  créée");      
              
              
              this.message = "Bonjour,"+ "<BR><BR><BR>"
              + "Merci, nous venons de réceptionner votre courrier concernant la fiche :"+ "<BR><BR>"+
              this.familleEdit + "/"+this. societeEdit               
              +"<BR><BR><BR>"
                     
              this.message2 =   "Cordialement, "+ "<BR>" +
                                "L’équipe Relation Partenaire" 

              //  console.log ('this.message: ', this.message +  this.message2);

               this.destinataire = this.emailT;

              //  console.log (' this.destinataire: ',  this.destinataire);

               this.service.sendMail(this.expediteur,this.destinataire,this.sujet,this.message + this.message2).subscribe((res: any) => {})

               alert ("L'usager concerné va recevoir dans quelques instants, un mail dans lequel sera mentionné "+
                       "l'accusé de réception de son message.")

                                
              // getRechercheNbFichesComNonTraitee


               this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
                          this.rechercheBackendData2 = res.data[0].compteur;
                          console.log ('res.data.compteur: ', res.data[0].compteur);
                    
                    
                            localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
                    
                            this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
                            console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);
                    
                })


               

      
        }

        




      

        onAnnuler() {  
          
                // this.commentaireForm.reset();

                this.commentaireForm.controls['selectedComment'].setValue("");

                this.commentaireForm.controls['selectedChoix'].setValue("");

                console.log (' a: ');


        }




        Apostrophe(Chaine_T: any) {

    
          this.T2 = " ";
      
          this.I = 0;
          this.J = 0;
      
     
          
      
          this.J = Chaine_T.length;
      
         
      
          while (this.I < (this.J + 1)) {
              if (Chaine_T.substr(this.I, 1) ===  "'") {
                    this.T2 = this.T2 + "'" + "'"
              }
              else {
                    this.T2 = this.T2 + Chaine_T.substr(this.I, 1)
              }
              this.I++
             
          }
        
       
        
              this.Chaine_T = this.T2.trim()
      
              // console.log (' J: ', this.Chaine_T);
        } 



      






}










// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-commentaire',
//   templateUrl: './commentaire.component.html',
//   styleUrls: ['./commentaire.component.scss']
// })
// export class CommentaireComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
