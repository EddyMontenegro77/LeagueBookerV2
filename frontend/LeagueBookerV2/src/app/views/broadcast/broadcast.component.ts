import { Component, ViewChild, ElementRef } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // Importa CommonModule
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { StreamingService } from '../../services/streaming.service';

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
  id : string = "";
  userId: number | undefined;
  streamingUser: string = '';
  stramingKey: string = '';
  // Función para iniciar la cámara
  constructor(private route: ActivatedRoute,private authService: AuthService, private streamingService: StreamingService) { } 

  ngOnInit() {
    // Suscríbete a los cambios de los parámetros de la ruta para obtener el id
    this.route.params.subscribe(params => {
      this.id = params['id']; // Obtén el id de la ruta
      console.log('ID from route:', this.id); // Verifica que el ID esté llegando
    });

    this.userId = this.authService.decodeToken(localStorage.getItem("token")!).id
    
    
  }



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

  //TODO hacer que aparezca luego de haber generado credenciales antes de pode iniciar a streamear 
  startStreaming(stream: MediaStream) {


    this.streamingService.getCredentials(this.userId!).subscribe((response:any)=>{
      this.streamingUser = response.streamingCredentials.streamingUser
      this.stramingKey =  response.streamingCredentials.streamingKey
      alert("User: "+response.streamingCredentials.streamingUser +" Key: "+ response.streamingCredentials.streamingKey)

      this.socket = new WebSocket('ws://localhost:8081'); // Cambiar con la URL de tu backend
      this.socket.onopen = () => {
        console.log({ userID: this.streamingUser, key: this.stramingKey })
        this.socket.send(JSON.stringify({ userID: `${this.streamingUser}`, key: `${this.stramingKey}` }));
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
    
    })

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

  generateCredentials(){
    
    this.userId = this.authService.decodeToken(localStorage.getItem("token")!).id
    console.log(this.id) 
    console.log(this.userId)
    this.streamingService.generateCredentials(this.userId,Number(this.id)).subscribe((data:any)=>{
      const key = data.streamingCredentials.streamingKey
      const user = data.streamingCredentials.streamingUser
      alert(`User = ${user} and key = ${key}`)
      //TODO generar para obs

    })
    
  }
}


