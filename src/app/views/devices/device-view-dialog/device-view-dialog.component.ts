// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component, ElementRef, Inject, OnDestroy, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { HttpParams } from '@angular/common/http';
import { DataService } from 'src/app/shared/services/data/data.service';
// @ts-ignore
import JSMpeg from '@cycjimmy/jsmpeg-player';
import Hls from 'hls.js';

// RTSP streams are proxied through a websocket server on this host.
const WS_HOST = 'ws://40.82.204.54:';

export interface DeviceViewData {
  streamUri: string;
}

@Component({
  selector: 'app-device-view-dialog',
  templateUrl: './device-view-dialog.component.html'
})
export class DeviceViewDialogComponent implements OnDestroy {

  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  displayHLSPlayer = false;
  displayRTSPPlayer = false;

  private streamUri: string;
  private hls: any = null;
  private rtspPlayer: any = null;

  constructor(@Inject(MAT_DIALOG_DATA) data: DeviceViewData, private dataService: DataService) {
    this.streamUri = data.streamUri;
  }

  ngAfterViewInit(): void {
    if (this.streamUri.endsWith('.m3u8')) {
      this.displayHLSPlayer = true;
      setTimeout(() => this.playM3U8Stream(), 0);
    } else if (this.streamUri.startsWith('rtsp')) {
      this.displayRTSPPlayer = true;
      this.playRtspStream();
    }
  }

  private playM3U8Stream(): void {
    const video = this.videoRef.nativeElement;
    if (video.canPlayType('application/vnd.apple.mpegURL')) {
      video.src = this.streamUri;
      return;
    }
    if (Hls.isSupported()) {
      this.hls = new Hls({ debug: false });
      this.hls.attachMedia(video);
      this.hls.on(Hls.Events.MEDIA_ATTACHED, () => {
        this.hls.loadSource(this.streamUri);
      });
      video.play();
    }
  }

  private playRtspStream(): void {
    let queryParams = new HttpParams();
    queryParams = queryParams.append('rtspUrl', this.streamUri);
    this.dataService.getStream(queryParams).subscribe(
      (data: any) => {
        this.rtspPlayer = new JSMpeg.Player(WS_HOST + data.wsPort, {
          canvas: this.canvasRef.nativeElement,
          autoplay: true,
          audio: true,
          loop: true
        });
      }, (err) => {
        console.log(err);
      }
    );
  }

  ngOnDestroy(): void {
    if (null != this.rtspPlayer) {
      let queryParams = new HttpParams();
      queryParams = queryParams.append('rtspUrl', this.streamUri);
      this.dataService.closeStream(queryParams).subscribe(
        () => this.rtspPlayer.destroy(),
        () => this.rtspPlayer.destroy()
      );
    }
    if (null != this.hls) {
      this.hls.destroy();
    }
  }

}
