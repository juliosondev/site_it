import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import createGlobe from 'cobe';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-globo',
  standalone: true,
  templateUrl: './globo.html',
  styleUrls: ['./globo.css']
})
export class Globo implements AfterViewInit, OnDestroy {

  @ViewChild('canvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private globe: any;
  private phi = 0;
  private width = 300; // inicialize com valor default
  private isBrowser = false;
  private resizeListener = () => this.onResize();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit() {
    if (this.isBrowser && this.canvasRef) {
      // pegar o tamanho real do canvas
      this.width = this.canvasRef.nativeElement.offsetWidth || 300;

      this.createGlobe();
      window.addEventListener('resize', this.resizeListener);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      window.removeEventListener('resize', this.resizeListener);
    }
    if (this.globe) this.globe.destroy();
  }

  private onResize() {
    if (!this.canvasRef) return;

    this.width = this.canvasRef.nativeElement.offsetWidth || 300;
    if (this.globe) this.globe.destroy();
    this.createGlobe();
  }

  private createGlobe() {
    if (!this.canvasRef) return;

    const canvas = this.canvasRef.nativeElement;

    canvas.width = this.width * 2;
    canvas.height = this.width * 2;

    this.globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: this.width * 2,
      height: this.width * 2,
      phi: 0,
      theta: 0.25,
      dark: 1,
      scale: 1.1,
      diffuse: 1.2,
      mapSamples: 40000,
      mapBrightness: 6,
      baseColor: [0.4, 0.6509, 1],
      markerColor: [1, 0, 0],
      glowColor: [0.2745, 0.5765, 0.898],
      opacity: 1,
      offset: [0, 0],
      markers: [],
      onRender: (state: any) => {
        state.phi = this.phi;
        this.phi += 0.003;
      },
    });
  }
}
