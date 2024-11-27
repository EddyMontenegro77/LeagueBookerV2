import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-dragndrop',
  standalone: true,
  imports: [NgFor],
  templateUrl: './dragndrop.component.html',
  styleUrls: ['./dragndrop.component.scss']
})
export class DragndropComponent {
  @Input() players: any[] = []; // Lista de jugadores
  @Input() isDragEnabled: boolean = true; // Controla si el drop está habilitado
  @Output() playersChange = new EventEmitter<any[]>(); // Notifica cambios

  draggedPlayer: any = null;

  onDragStart(event: DragEvent, player: any) {
    if (this.isDragEnabled) {
      this.draggedPlayer = player;
    }
  }

  onDragOver(event: DragEvent) {
    if (this.isDragEnabled) {
      event.preventDefault();
    }
  }

  onDrop(event: DragEvent) {
    if (this.isDragEnabled && this.draggedPlayer) {
      const canvasRect = (event.target as HTMLElement).getBoundingClientRect();
      const x = event.clientX - canvasRect.left;
      const y = event.clientY - canvasRect.top;

      // Actualizar posición del jugador
      this.draggedPlayer.position = { x, y };

      // Emitir cambios al componente padre
      this.playersChange.emit(this.players);
      this.draggedPlayer = null;
    }
  }
}
