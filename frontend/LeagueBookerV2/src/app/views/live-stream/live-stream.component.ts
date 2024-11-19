import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Route, RouterModule } from '@angular/router';
import Hls from 'hls.js';
import { StreamingService } from '../../services/streaming.service';
import { AuthService } from '../../services/auth.service';
import { MatchsService } from '../../services/matchs.service';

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
  teams: string = ''
  constructor(private streamingService: StreamingService, private authService: AuthService, private route: ActivatedRoute,private matchService: MatchsService){}
  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.matchService.getMatchById(id).subscribe((data:any) => {
      console.log(data)
      this.teams = data.friendlyMatch.HomeName +" vs " +  data.friendlyMatch.AwayName ;
    });
    }

  ngAfterViewInit(): void {
    this.initializeVideo();
  }

  initializeVideo(): void {
    const video = this.videoRef.nativeElement;
    const id = this.route.snapshot.paramMap.get('id');
    this.streamingService.getUserID(Number(id)).subscribe((response:any)=>{
      const userStreaming = response.streamingCredentials.streamingUser
      console.log(userStreaming)
      if(userStreaming === 'Stream id not found'){
        alert("Stream has not been started.")
      }else{
        this.videoSrc = `http://localhost:8080/hls/${userStreaming}.m3u8`;
        if (Hls.isSupported()) {
          const hls = new Hls();
          hls.loadSource(this.videoSrc);
          hls.attachMedia(video);
        }

      }
    })
 /*else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = this.videoSrc;
    }*/
  }
}
