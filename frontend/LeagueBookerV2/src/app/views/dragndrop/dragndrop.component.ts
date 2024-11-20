import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dragndrop',
  standalone: true,
  imports: [NgFor],
  templateUrl: './dragndrop.component.html',
  styleUrl: './dragndrop.component.scss'
})
export class DragndropComponent {
  players = [
    { id: 1, name: 'Marc-André ter Stegen', number: 1, position: { x: null, y: null } },
    { id: 2, name: 'Jules Koundé', number: 23, position: { x: null, y: null } },
    { id: 3, name: 'Ronald Araujo', number: 4, position: { x: null, y: null } },
    { id: 4, name: 'Pau Cubarsí', number: 15, position: { x: null, y: null } },
    { id: 5, name: 'João Cancelo', number: 22, position: { x: null, y: null } },
    { id: 6, name: 'Ilkay Gündoğan', number: 8, position: { x: null, y: null } },
    { id: 7, name: 'Frenkie de Jong', number: 21, position: { x: null, y: null } },
    { id: 8, name: 'Pedri', number: 16, position: { x: null, y: null } },
    { id: 9, name: 'Lamine Yamal', number: 17, position: { x: null, y: null } },
    { id: 10, name: 'Robert Lewandowski', number: 9, position: { x: null, y: null } },
    { id: 11, name: 'Fermín López', number: 30, position: { x: null, y: null } },
  ];

  draggedPlayer: any = null;

  onDragStart(event: DragEvent, player: any) {
    this.draggedPlayer = player;
  }

  onDragOver(event: DragEvent) {
    event.preventDefault(); // Permitir el drop
  }

  onDrop(event: DragEvent) {
    if (this.draggedPlayer) {
      const canvasRect = (event.target as HTMLElement).getBoundingClientRect();
      const x = event.clientX - canvasRect.left;
      const y = event.clientY - canvasRect.top;

      // Actualizar pos del jugador
      this.draggedPlayer.position = { x, y };
      this.draggedPlayer = null;
    }
  }
}
