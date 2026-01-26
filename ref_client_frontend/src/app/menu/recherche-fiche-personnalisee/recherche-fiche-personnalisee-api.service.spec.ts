import { TestBed } from '@angular/core/testing';

import { RechercheFichePersonnaliseeApiService } from './recherche-fiche-personnalisee-api.service';

describe('RechercheFichePersonnaliseeApiService', () => {
  let service: RechercheFichePersonnaliseeApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechercheFichePersonnaliseeApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});



      // onExcel():void {

   
      //   let famille = this.rechercheFichePersonnaliseeForm.controls['familleSelect'].value;
    
      //   let presentationDuClient: boolean = this.rechercheFichePersonnaliseeForm.value.presentationDuClientSelect;
      //   this.presentationDuClient2 = presentationDuClient;
      //   let interetASuivreLeClient: boolean = this.rechercheFichePersonnaliseeForm.value.interetASuivreLeClientSelect;
      //   this.interetASuivreLeClient2 = interetASuivreLeClient;
      //   let contraintesDuClient: boolean = this.rechercheFichePersonnaliseeForm.value.contraintesDuClientSelect;
      //   this.contraintesDuClient2 = contraintesDuClient;
      //   let contactsPrivilegies: boolean = this.rechercheFichePersonnaliseeForm.value.contactsPrivilegiesSelect;
      //   this.contactsPrivilegies2 = contactsPrivilegies;
      //   let principaleAction: boolean = this.rechercheFichePersonnaliseeForm.value.principaleActionSelect;
      //   this.principaleAction2 = principaleAction;
      //   let principaleAlertes: boolean = this.rechercheFichePersonnaliseeForm.value.principaleAlertesSelect;
      //   this.principaleAlertes2 = principaleAlertes;
    
      //   let nom: boolean = this.rechercheFichePersonnaliseeForm.value.nomSelect;
      //   this.nom2 = nom;
      //   let prenom: boolean = this.rechercheFichePersonnaliseeForm.value.prenomSelect;
      //   this.prenom2 = prenom;
      //   let fonction: boolean = this.rechercheFichePersonnaliseeForm.value.fonctionSelect;
      //   this.fonction2 = fonction;
      //   let direction: boolean = this.rechercheFichePersonnaliseeForm.value.directionSelect;
      //   this.direction2 = direction;
      //   let email: boolean = this.rechercheFichePersonnaliseeForm.value.emailSelect;
      //   this.email2 = email;
      //   let telephoneMobile: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneMobileSelect;
      //   this.telephoneMobile2 = telephoneMobile;
      //   let telephoneFixe: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneFixeSelect;
      //   this.telephoneFixe2 = telephoneFixe;
      //   let probleme: boolean = this.rechercheFichePersonnaliseeForm.value.problemeSelect;
      //   this.probleme2 = probleme;
        
      //   let nomDsi: boolean = this.rechercheFichePersonnaliseeForm.value.nomDsiSelect;
      //   this.nomDsi2 = nomDsi;
      //   let prenomDsi: boolean = this.rechercheFichePersonnaliseeForm.value.prenomDsiSelect;
      //   this.prenomDsi2 = prenomDsi;
      //   let fonctionDsi: boolean = this.rechercheFichePersonnaliseeForm.value.fonctionDsiSelect;
      //   this.fonctionDsi2 = fonctionDsi;
      //   let directionDsi: boolean = this.rechercheFichePersonnaliseeForm.value.directionDsiSelect;
      //   this.directionDsi2 = directionDsi;
      //   let emailDsi: boolean = this.rechercheFichePersonnaliseeForm.value.emailDsiSelect;
      //   this.emailDsi2 = emailDsi;       
      //   let telephoneMobileDsi: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneMobileDsiSelect;
      //   this.telephoneMobileDsi2 = telephoneMobileDsi;
      //   let telephoneFixeDsi: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneFixeDsiSelect;
      //   this.telephoneFixeDsi2 = telephoneFixeDsi;
      //   let problemeDsi: boolean = this.rechercheFichePersonnaliseeForm.value.problemeDsiSelect;
      //   this.problemeDsi2 = problemeDsi;
    
        
                
      //   console.log ('famille: ', famille);     
      
      //   console.log ('presentationDuClient: ', presentationDuClient);
      //   console.log ('presentationDuClient2: ', this.presentationDuClient2);
    
      //   console.log ('interetASuivreLeClient: ', interetASuivreLeClient); 
      //   console.log ('interetASuivreLeClient2: ', this.interetASuivreLeClient2);    
      
      //   console.log ('contraintesDuClient: ', contraintesDuClient);
      //   console.log ('contraintesDuClient2: ', this.contraintesDuClient2);          
    
      //   console.log ('contactsPrivilegies: ', contactsPrivilegies);
      //   console.log ('contactsPrivilegies2: ', this.contactsPrivilegies2);          
      
      //   console.log ('principaleAction: ', principaleAction);
      //   console.log ('principaleAction2: ', this.principaleAction2); 
    
      //   console.log ('principaleAlertes: ', principaleAlertes);     
      //   console.log ('principaleAlertes2: ', this.principaleAlertes2); 
        
    
    
       
      
      //   console.log ('nom: ', nom);
      //   console.log ('nom2: ', this.nom2);
    
    
      //   console.log ('prenom: ', prenom); 
      //   console.log ('prenom2: ', this.prenom2); 
      
      //   console.log ('fonction: ', fonction);
      //   console.log ('fonction2: ', this.fonction2);       
    
      //   console.log ('direction: ', direction);
      //   console.log ('direction2: ', this.direction2);     
      
      //   console.log ('email: ', email);
      //   console.log ('email2: ', this.email2); 
    
      //   console.log ('telephoneMobile: ', telephoneMobile);
      //   console.log ('telephoneMobile2: ', this.telephoneMobile2);      
        
      //   console.log ('telephoneFixe: ', telephoneFixe);
      //   console.log ('telephoneFixe2: ', this.telephoneFixe2); 
    
      //   console.log ('probleme: ', probleme);    
      //   console.log ('probleme2: ', this.probleme2);  
        
                
       
      //   this.Apostrophe(famille);
      //   let famille_T = this.Chaine_T;
    
      //   this.service.getRecherchePartenaire(famille_T).subscribe((res: any) => {
      //     this.rechercheBackendData = res.data;
      //     console.log ('res.data: ', res.data);        
    
      //       // Création du workbook Excel
    
      //       const workbook = new Excel.Workbook();
    
      //       //  const worksheet = workbook.addWorksheet(sheetName);
    
      //       const usagers  = workbook.addWorksheet('Usagers');
      //       const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      //       const EXCEL_EXTENSION = '.xlsx';
    
      //       let excelFileName: string = "FichierPartenaire";
    
      //       console.log ('a: ');  
            
             
    
      //       usagers.getColumn("A").width = 60;
      //       usagers.getColumn("B").width = 60;
            
    
    
      //       // If (presentationDuClient === true) 
      //       //     {   console.log ('this.presentationDuClient3: ' + presentationDuClient); 
      //       //   }   
    
      //       const largeur3 = presentationDuClient?100:0;
      //       usagers.getColumn("C").width = largeur3;
    
      //       const largeur4 = interetASuivreLeClient?100:0;
      //       usagers.getColumn("D").width = largeur4;
    
      //       const largeur5 = contraintesDuClient?100:0;
      //       usagers.getColumn("E").width = largeur5;
    
      //       const largeur6 = contactsPrivilegies?100:0;
      //       usagers.getColumn("F").width = largeur6;
    
      //       const largeur7 = principaleAction?100:0;
      //       usagers.getColumn("G").width = largeur7;
    
      //       const largeur8 = principaleAlertes?100:0;
      //       usagers.getColumn("H").width = largeur8;
    
      //       const largeur9 = presentationDuClient?100:0;
      //       usagers.getColumn("I").width = largeur9;
            
      //       const largeur10 = interetASuivreLeClient?100:0;
      //       usagers.getColumn("J").width = largeur10;
    
      //       const largeur11 = contraintesDuClient?100:0;
      //       usagers.getColumn("K").width = largeur11;
    
      //       const largeur12 = contactsPrivilegies?100:0;
      //       usagers.getColumn("L").width = largeur12;
    
      //       const largeur13 = principaleAction?100:0;
      //       usagers.getColumn("M").width = largeur13
    
      //       const largeur14 = principaleAlertes?100:0;
      //       usagers.getColumn("N").width = largeur14;
    
      //       const largeur15 = contactsPrivilegies?100:0;
      //       usagers.getColumn("O").width = largeur15;
    
      //       const largeur16 = principaleAction?100:0;
      //       usagers.getColumn("P").width = largeur16;
    
           
                           
           
            
      //       console.log ('a2: ');   
    
      //       usagers.getCell('A1').value = "Nom du partenaire";
      //       usagers.getCell('B1').value = "Contrat de service";
    
      //       // Liste des rubriques d'un Partenaire
    
      //       const nom3 = presentationDuClient?"Présentation du partenaire":"";
      //       usagers.getCell('C1').value = nom3;
      //       const nom4 = interetASuivreLeClient?"Présentation du contrat de service":"";
      //       usagers.getCell('D1').value = nom4;
      //       const nom5 = contraintesDuClient?"Contraintes":"";
      //       usagers.getCell('E1').value = nom5;
      //       const nom6 = contactsPrivilegies?"Contacts priviligiés":"";
      //       usagers.getCell('F1').value = nom6;
      //       const nom7 = principaleAction?"Principale Action":"";
      //       usagers.getCell('G1').value = nom7;
      //       const nom8 = principaleAlertes?"Principales alertes":"";
      //       usagers.getCell('H1').value = nom8;
    
      //       // Liste des rubriques d'un 'Contact partenaire'	 
    
      //       const nom9 = nom?"Nom":"";
      //       usagers.getCell('I1').value = nom9;
      //       const nom10 =  prenom?"Prénom":"";
      //       usagers.getCell('J1').value = nom10;
      //       const nom11 = fonction?"Fonction":"";
      //       usagers.getCell('K1').value = nom11;
      //       const nom12 = direction?"Direction":"";
      //       usagers.getCell('L1').value = nom12;
      //       const nom13 = email?"Adresse e-mail":"";
      //       usagers.getCell('M1').value = nom13;
      //       const nom14 = telephoneMobile?"Téléphone mobile":"";
      //       usagers.getCell('N1').value = nom14;
      //       const nom15 = telephoneFixe?"Téléphone fixe":"";
      //       usagers.getCell('O1').value = nom15;
      //       const nom16 = probleme?"Commentaire":"";
      //       usagers.getCell('P1').value = nom16;
    
      //       // Liste des rubriques d'un 'Contact DGA-Tech/DG '
    
      //       const nom17 = nom?"Nom":"";
      //       usagers.getCell('Q1').value = nom17;
      //       const nom18 =  prenom?"Prénom":"";
      //       usagers.getCell('R1').value = nom18;
      //       const nom19 = fonction?"Fonction":"";
      //       usagers.getCell('S1').value = nom19;
      //       const nom20 = direction?"Direction":"";
      //       usagers.getCell('T1').value = nom20;
      //       const nom21 = email?"Adresse e-mail":"";
      //       usagers.getCell('U1').value = nom21;
      //       const nom22 = telephoneMobile?"Téléphone mobile":"";
      //       usagers.getCell('V1').value = nom22;
      //       const nom23 = telephoneFixe?"Téléphone fixe":"";
      //       usagers.getCell('W1').value = nom23;
      //       const nom24 = probleme?"Commentaire":"";
      //       usagers.getCell('X1').value = nom24;
    
    
           
    
      //       console.log ('a3: ');          
              
          
      //       usagers.getCell('A1').font = {bold:true};
      //       usagers.getCell('B1').font = {bold:true};
            
    
      //        presentationDuClient?(usagers.getCell('C1').font = {bold:true}):"";
      //        interetASuivreLeClient?(usagers.getCell('D1').font = {bold:true}):"";
      //        contraintesDuClient?(usagers.getCell('E1').font = {bold:true}):"";
      //        contactsPrivilegies?(usagers.getCell('F1').font = {bold:true}):"";
      //        principaleAction?(usagers.getCell('G1').font = {bold:true}):"";
      //        principaleAlertes?(usagers.getCell('H1').font = {bold:true}):"";
    
      //        nom?(usagers.getCell('I1').font = {bold:true}):"";
      //        prenom?(usagers.getCell('J1').font = {bold:true}):"";
      //        fonction?(usagers.getCell('K1').font = {bold:true}):"";
      //        direction?(usagers.getCell('L1').font = {bold:true}):"";
      //        email?(usagers.getCell('M1').font = {bold:true}):"";
      //        telephoneMobile?(usagers.getCell('N1').font = {bold:true}):"";
      //        telephoneFixe?(usagers.getCell('O1').font = {bold:true}):"";
      //        probleme?(usagers.getCell('P1').font = {bold:true}):"";
    
      //        nomDsi?(usagers.getCell('Q1').font = {bold:true}):"";
      //        prenomDsi?(usagers.getCell('R1').font = {bold:true}):"";
      //        fonctionDsi?(usagers.getCell('S1').font = {bold:true}):"";
      //        directionDsi?(usagers.getCell('T1').font = {bold:true}):"";
      //        emailDsi?(usagers.getCell('U1').font = {bold:true}):"";
      //        telephoneMobileDsi?(usagers.getCell('V1').font = {bold:true}):"";
      //        telephoneFixeDsi?(usagers.getCell('W1').font = {bold:true}):"";
      //        problemeDsi?(usagers.getCell('X1').font = {bold:true}):"";
    
             
    
      //       console.log ('a4: ');
    
      
      //       usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      //       usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
    
    
      //       presentationDuClient?(usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       interetASuivreLeClient?(usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       contraintesDuClient?(usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       contactsPrivilegies?(usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       principaleAction?(usagers.getCell('G1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       principaleAlertes?(usagers.getCell('H1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
    
      //       nom?(usagers.getCell('I1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       prenom?(usagers.getCell('J1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       fonction?(usagers.getCell('K1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       direction?(usagers.getCell('L1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       email?(usagers.getCell('M1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       telephoneMobile?(usagers.getCell('N1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       telephoneFixe?(usagers.getCell('O1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       probleme?(usagers.getCell('P1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
    
      //       nomDsi?(usagers.getCell('Q1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       prenomDsi?(usagers.getCell('R1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       fonctionDsi?(usagers.getCell('S1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       directionDsi?(usagers.getCell('T1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       emailDsi?(usagers.getCell('U1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       telephoneMobileDsi?(usagers.getCell('V1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       telephoneFixeDsi?(usagers.getCell('W1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //       problemeDsi?(usagers.getCell('X1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
            
      //       console.log ('a5: ');
    
               
                  
      //        let ligne = 2;
    
      //         console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);
    
       
      //         // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
    
      //          this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
    
               
    
      //                console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
        
      //               usagers.getCell(ligne,1).value = rechercheBackendData.famille;
      //               usagers.getCell(ligne,2).value = rechercheBackendData.societe;
    
                    
      //               const valeur3 = presentationDuClient?rechercheBackendData.presentationDuClient:"";
      //               usagers.getCell(ligne,3).value = valeur3;
      //               const valeur4 = interetASuivreLeClient?rechercheBackendData.interetASuivreLeClient:"";
      //               usagers.getCell(ligne,4).value = valeur4;
      //               const valeur5 = contraintesDuClient?rechercheBackendData.contraintesDuClient:"";
      //               usagers.getCell(ligne,5).value = valeur5;
      //               const valeur6 = contactsPrivilegies?rechercheBackendData.contactsPrivilegies:"";
      //               usagers.getCell(ligne,6).value = valeur6;
      //               const valeur7 = principaleAction?rechercheBackendData.principaleAction:"";
      //               usagers.getCell(ligne,7).value = valeur7;
      //               const valeur8 = principaleAlertes?rechercheBackendData.alertes:"";
      //               usagers.getCell(ligne,8).value = valeur8;
    
      //               const valeur9 = nom?rechercheBackendData.nomPar:"";
      //               usagers.getCell(ligne,9).value = valeur9;
      //               const valeur10 = prenom?rechercheBackendData.prenomPar:"";
      //               usagers.getCell(ligne,10).value = valeur10;
      //               const valeur11 = fonction?rechercheBackendData.fonctionPar:"";
      //               usagers.getCell(ligne,11).value = valeur11;
      //               const valeur12 = direction?rechercheBackendData.directionPar:"";
      //               usagers.getCell(ligne,12).value = valeur12;
      //               const valeur13 = email?rechercheBackendData.emailPar:"";
      //               usagers.getCell(ligne,13).value = valeur13;
      //               const valeur14 = telephoneMobile?rechercheBackendData.telephoneMobilePar:"";
      //               usagers.getCell(ligne,14).value = valeur14;
      //               const valeur15 = telephoneFixe?rechercheBackendData.telephoneFixePar:"";
      //               usagers.getCell(ligne,15).value = valeur15;
      //               const valeur16 = probleme?rechercheBackendData.problemePar:"";
      //               usagers.getCell(ligne,16).value = valeur16;
    
      //               const valeur17 = nomDsi?rechercheBackendData.nomDsi:"";
      //               usagers.getCell(ligne,17).value = valeur17;
      //               const valeur18 = prenomDsi?rechercheBackendData.prenomDsi:"";
      //               usagers.getCell(ligne,18).value = valeur18;
      //               const valeur19 = fonctionDsi?rechercheBackendData.fonctionDsi:"";
      //               usagers.getCell(ligne,19).value = valeur19;
      //               const valeur20 = directionDsi?rechercheBackendData.directionDsi:"";
      //               usagers.getCell(ligne,20).value = valeur20;
      //               const valeur21 = emailDsi?rechercheBackendData.emailDsi:"";
      //               usagers.getCell(ligne,21).value = valeur21;
      //               const valeur22 = telephoneMobileDsi?rechercheBackendData.telephoneMobileDsi:"";
      //               usagers.getCell(ligne,22).value = valeur22;
      //               const valeur23 = telephoneFixeDsi?rechercheBackendData.telephoneFixeDsi:"";
      //               usagers.getCell(ligne,23).value = valeur23;
      //               const valeur24 = problemeDsi?rechercheBackendData.problemeDsi:"";
      //               usagers.getCell(ligne,24).value = valeur24;
                  
    
    
    
    
      //               console.log ('a6: ');             
                  
                     
                                    
      //               usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      //               usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
    
    
    
      //               presentationDuClient?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               interetASuivreLeClient?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               contraintesDuClient?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               contactsPrivilegies?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               principaleAction?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               principaleAlertes?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
    
      //               nom?(usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               prenom?(usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               fonction?(usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               direction?(usagers.getCell(ligne,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               email?(usagers.getCell(ligne,13).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               telephoneMobile?(usagers.getCell(ligne,14).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               telephoneFixe?(usagers.getCell(ligne,15).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               probleme?(usagers.getCell(ligne,16).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
    
      //               nomDsi?(usagers.getCell(ligne,17).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               prenomDsi?(usagers.getCell(ligne,18).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               fonctionDsi?(usagers.getCell(ligne,19).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               directionDsi?(usagers.getCell(ligne,20).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               emailDsi?(usagers.getCell(ligne,21).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               telephoneMobileDsi?(usagers.getCell(ligne,22).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               telephoneFixeDsi?(usagers.getCell(ligne,23).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      //               problemeDsi?(usagers.getCell(ligne,24).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                          
                     
    
      //               console.log ('a7: ');        
              
      //               ligne ++;
        
      //           });
    
      //             /*Save Excel File*/
    
      //           workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
      //           const blob = new Blob([data], { type: EXCEL_TYPE });
      //           saveAs(blob, excelFileName + EXCEL_EXTENSION);
    
               
      //        });
    
      //     })
              
      // }

