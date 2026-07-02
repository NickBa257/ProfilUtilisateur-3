import {
  Component,
  DoCheck,
  OnDestroy,
  OnInit,
  SimpleChanges,
  OnChanges,
  Input,
} from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnChanges, OnInit, OnDestroy, DoCheck {
  @Input() recuId!: number;
  @Input() recuNom!: string;

  onInit: number = 0;
  onChanges: number = 0;
  onDocheck: number = 0;
  onDestroy: number = 0;

  ngOnInit(): void {
    console.log('Initialisation du composant child');
    this.onInit++;
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(
      "Ancien valeur de l'id:" +
        changes['recuId'].previousValue +
        ", Nouvelle valeur l'id:" +
        changes['recuId'].currentValue,
    );
    this.onChanges++;
  }

  ngOnDestroy(): void {
    console.log('Destruction du composant child');
    this.onDestroy++;
  }

  ngDoCheck(): void {
    console.log('Changement dans doCheck du composant child');
    this.onDocheck++;
  }
}
