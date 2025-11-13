import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {  Router } from '@angular/router';
import { Commentaire2ApiService } from './commentaire2-api.service';

import {NestedTreeControl} from '@angular/cdk/tree';
import {MatTreeNestedDataSource} from '@angular/material/tree';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-commentaire2',
  templateUrl: './commentaire2.component.html',
  styleUrls: ['./commentaire2.component.scss']
})

export class Commentaire2Component implements OnInit {
 
   rechercheBackendData: any;
   rechercheBackendData2: any;
   rechercheBackendData3: any[] =[];

   commentaire2Form = new UntypedFormGroup({

     'id': new UntypedFormControl('', Validators.required),
     'nomIdentifiant': new UntypedFormControl('', Validators.required),
     'prenomIdentifiant': new UntypedFormControl('', Validators.required),
     'dateIdentifiant': new UntypedFormControl('', Validators.required),
     'famille': new UntypedFormControl('', Validators.required),
     'societe': new UntypedFormControl('', Validators.required),
     'nomIdentifiant2': new UntypedFormControl('', Validators.required),
     'prenomIdentifiant2': new UntypedFormControl('', Validators.required), 
     'dateIdentifiant2': new UntypedFormControl('', Validators.required),

   });

  
      id :any;

      editCommentaireId:  any;

      editNbFichesCommNonTraitee :any;

        
      identifiantEdit:  any;
      nom: string | undefined;
      prenom : string | undefined;
  

  constructor(private service: Commentaire2ApiService,private router: Router) { }

  //  ngOnInit()
  // permet d'initialiser le programme
 
  ngOnInit() { 

     this.identifiantEdit = localStorage.getItem('identifiantEdit');

         this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });      

               console.log ("Liste des commentaires: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Liste des commentaires: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
          }) // getNomPrenom     
    

          this.service.remplissageHistoriquePage("Gérer les commentaires").subscribe
          ((res: any) => {
              // console.log ('resRemplissageHistoriquePage2: ' + res);                        
          })  //remplissageHistoriquePage  
        
          this.service.getRecherche().subscribe((res: any) => {
            this.rechercheBackendData = res.data;
            //  console.log ('res.data: ', res.data);
          })

          // getRechercheNbFichesComNonTraitee

          this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {

              this.rechercheBackendData2 = res.data[0].compteur;
                    
              localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  

              this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee');       

          })
  
  }  //  ngOnInit()     

   // onGo
   // permet d'accéder au formulaire 'Fiche d'un commentaire'

   onGo(id:any) {

             
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Action du bouton 'Go': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Action du bouton 'Go': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })     
        


        this.id = id;

        localStorage.setItem('commentaireId', this.id);  

        this.editCommentaireId = localStorage.getItem('commentaireId'); 
        
        this.router.navigate(['/commentaire3'])

   } // onGo

  //  onDel(id:any)
  // permet de supprimer la fiche de commentaire en question

   onDel(id:any): void {


    
    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Annulation d'une suppression d'un commentaire: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Annulation d'une suppression d'un commentaire: : " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
      })    
  
    if (confirm("Confirmez-vous la suppression ?")) {     
      
      
         this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Suppression d'un commentaire: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Suppression d'un commentaire: : " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    
  

         // var f = myObject.GetFile("c:\\mytest.txt");
        // f.Delete();
   
        this.service.deleteCommentaire2(id).subscribe();

        this.service.deleteCommentaire2Pj(id).subscribe();

        this.router.navigate(['/commentaire2']).then(() => { window.location.reload(); });               

    }

       // getRechercheNbFichesComNonTraitee

      this.service.getRechercheNbFichesComNonTraitee().subscribe((res: any) => {
          this.rechercheBackendData2 = res.data[0].compteur;
      
          localStorage.setItem('nbFichesCommNonTraitee', res.data[0].compteur);  
          this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
         
      })  // getRechercheNbFichesComNonTraitee

   
  } // onDel(id:any)

  
// onExcel()
// permet de créer un fichier 'Excel' contenant la Liste des commentaires présents dans le site 'Ref_client'

  onExcel() {
        
    // console.log ("onExcel()");  
    
    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant tous les commentaires: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant tous les commentaires: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
     })    
        
    this.service.getRecherche().subscribe((res: any) => {
      this.rechercheBackendData3 = res.data;
        
            // Création du workbook Excel

            const workbook = new Excel.Workbook();
    
            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';
  
            let excelFileName: string = "FichierCommentaires";
  
            usagers.getColumn("A").width = 100;
            usagers.getColumn("B").width = 100;
            usagers.getColumn("C").width = 60;
            usagers.getColumn("D").width = 100;
            usagers.getColumn("E").width = 100;
            usagers.getColumn("F").width = 100;
            usagers.getColumn("G").width = 100;
            usagers.getColumn("H").width = 60;  
  
            usagers.getCell('A1').value = "Nom du rédacteur ";
            usagers.getCell('B1').value = "Prénom du rédacteur";
            usagers.getCell('C1').value = "Date de la rédaction";
            usagers.getCell('D1').value = "Partenaire";
            usagers.getCell('E1').value = "Intitulé du contrat de service";
            usagers.getCell('F1').value = "Nom de l'auteur de la réponse";
            usagers.getCell('G1').value = "Prénom de l'auteur de la réponse";
            usagers.getCell('H1').value = "Date de traitement";
          
            usagers.getCell('A1').font = {bold:true};
            usagers.getCell('B1').font = {bold:true};
            usagers.getCell('C1').font = {bold:true};
            usagers.getCell('D1').font = {bold:true};
            usagers.getCell('E1').font = {bold:true};
            usagers.getCell('F1').font = {bold:true};
            usagers.getCell('G1').font = {bold:true};  
            usagers.getCell('H1').font = {bold:true};  

            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('G1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('H1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
            let ligne = 2;           
    
            this.rechercheBackendData3.forEach(function (rechercheBackendData3) {      
                        
                    usagers.getCell(ligne,1).value = rechercheBackendData3.nomIdentifiant;
                    usagers.getCell(ligne,2).value = rechercheBackendData3.prenomIdentifiant;
                    usagers.getCell(ligne,3).value = rechercheBackendData3.dateIdentifiant;
                    usagers.getCell(ligne,4).value = rechercheBackendData3.famille;
                    usagers.getCell(ligne,5).value = rechercheBackendData3.societe;
                    usagers.getCell(ligne,6).value = rechercheBackendData3.nomIdentifiant2; 
                    usagers.getCell(ligne,7).value = rechercheBackendData3.prenomIdentifiant2;
                    usagers.getCell(ligne,8).value = rechercheBackendData3.dateIdentifiant2; 
                                    
                    usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};                    
  
                    ligne ++;

                });

                   /*Save Excel File*/

                   workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                      const blob = new Blob([data], { type: EXCEL_TYPE });
                      saveAs(blob, excelFileName + EXCEL_EXTENSION);               
                  });

          })
  
  } // onExcel()      
      
}  //export










// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-commentaire2',
//   templateUrl: './commentaire2.component.html',
//   styleUrls: ['./commentaire2.component.scss']
// })
// export class Commentaire2Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
