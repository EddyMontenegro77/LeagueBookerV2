import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import Hls from 'hls.js';

@Component({
  selector: 'app-live-stream',
  templateUrl: './live-stream.component.html',
  standalone: true ,
  styleUrls: ['./live-stream.component.scss'],
  imports: [RouterModule]
})
export class LiveStreamComponent implements OnInit {
  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;

  videoSrc: string = 'http://localhost:8081/hls/userID.m3u8';

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initializeVideo();
  }

  initializeVideo(): void {
    const video = this.videoRef.nativeElement;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(this.videoSrc);
      hls.attachMedia(video);
    } /*else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = this.videoSrc;
    }*/
  }
}
