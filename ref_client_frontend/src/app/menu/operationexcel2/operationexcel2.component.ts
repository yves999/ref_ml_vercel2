import { Component, OnInit } from '@angular/core';



interface Item  {
  id: number;
  name: string;
  // Autres champs communs
}

let array1: Item[]  = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 3, name: 'Item 3' }
];

let array2: Item[] = [
  { id: 2, name: 'Item 2 Updated' },
  { id: 4, name: 'Item 4' },
  { id: 5, name: 'Item 5' }
];



@Component({
  selector: 'app-operationexcel2',
  templateUrl: './operationexcel2.component.html',
  styleUrls: ['./operationexcel2.component.scss']
})
export class Operationexcel2Component implements OnInit {

  constructor() { }

  ngOnInit(): void {

          let mergedArray: Item[] = array1.map(item1 => {
            let matchingItem2 = array2.find(item2 => item2.id === item1.id);
            if (matchingItem2) {
                return { ...item1, ...matchingItem2 }; // Fusionne les deux objets
            } else {
                return item1; // Si l'élément correspondant n'est pas trouvé dans array2, renvoie simplement l'élément de array1
            }
        });
        
        // Ajouter les éléments restants de array2 qui ne sont pas présents dans array1
        array2.forEach(item2 => {
            if (!mergedArray.find(item => item.id === item2.id)) {
                mergedArray.push(item2);
            }
        });
        
        console.log(mergedArray);


  }

}
