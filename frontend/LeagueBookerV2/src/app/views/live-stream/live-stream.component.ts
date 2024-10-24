import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import Hls from 'hls.js';
import { StreamingService } from '../../services/streaming.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-live-stream',
  templateUrl: './live-stream.component.html',
  standalone: true ,
  styleUrls: ['./live-stream.component.scss'],
  imports: [RouterModule]
})
export class LiveStreamComponent implements OnInit {
  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;

  videoSrc: string = 'http://localhost:8080/hls/userID.m3u8';
  userId: number|undefined
  constructor(private streamingService: StreamingService, private authService: AuthService){}
  ngOnInit(){

    

    

    
    }

  ngAfterViewInit(): void {
    this.initializeVideo();
  }

  initializeVideo(): void {
    const video = this.videoRef.nativeElement;
    this.userId = this.authService.decodeToken(localStorage.getItem("token")!).id
    this.streamingService.getCredentials(this.userId).subscribe((response:any)=>{
      const userStreaming = response.streamingCredentials.streamingUser
      console.log(userStreaming)
      this.videoSrc = `http://localhost:8080/hls/${userStreaming}.m3u8`;
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(this.videoSrc);
        hls.attachMedia(video);
      }
    })
 /*else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = this.videoSrc;
    }*/
  }
}
