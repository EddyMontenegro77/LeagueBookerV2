import { Component, ViewChild, ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // Importa CommonModule

@Component({
  selector: 'app-broadcast',
  standalone: true,
  imports: [RouterModule,CommonModule],
  templateUrl: './broadcast.component.html',
  styleUrls: ['./broadcast.component.scss'],
   // Corregí 'styleUrl' a 'styleUrls'
})
export class BroadcastComponent {
  //@ViewChild('videoElement', { static: true }) videoElement!: ElementRef;
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  isStreaming: boolean = false; // Estado del stream
  mediaRecorder: any;
  socket: any;
  stream: MediaStream | undefined;
  // Función para iniciar la cámara
  async startCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const videoElement = this.videoElement.nativeElement;
      videoElement.srcObject = this.stream;
      this.isStreaming = true; // Cambia el estado de transmisión a activo
      this.startStreaming(this.stream)
    } catch (err) {
      console.error('Error al acceder a la cámara:', err);
    }
  }

  // Función para iniciar la transmisión del video al backend
  startStreaming(stream: MediaStream) {
    this.socket = new WebSocket('ws://localhost:8080'); // Cambiar con la URL de tu backend
    this.socket.onopen = () => {
      this.mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm' });

      this.mediaRecorder.ondataavailable = (event:any) => {
        if (event.data.size > 0 && this.socket) {
          this.socket.send(event.data); // Enviar los fragmentos de video al servidor
        }
      };

      this.mediaRecorder.start(1000); // Enviar datos cada segundo
    };

    this.socket.onerror = (error:any) => {
      console.error('Error en el WebSocket: ', error);
    };
  }

  // Función para detener la transmisión
  stopStream() {
    if (this.mediaRecorder) {
      this.mediaRecorder.stop();
    }
    if (this.socket) {
      this.socket.close();
    }
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop()); // Detén todas las pistas de la cámara
    }
    const videoElement = this.videoElement.nativeElement;
    if (videoElement) {
      videoElement.srcObject = null; // Limpia el video
    }
    this.isStreaming = false; // Cambia el estado de transmisión a inactivo
  }
}
