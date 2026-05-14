import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appSurvol]',
  standalone: true
})
export class SurvolDirective {
  @Input() appSurvol = '#fffde7';

  private couleurOriginale = '';

  constructor(private el: ElementRef<HTMLElement>) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    const native = this.el.nativeElement;
    this.couleurOriginale = native.style.backgroundColor;
    native.style.backgroundColor = this.appSurvol;
    native.style.cursor = 'pointer';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = this.couleurOriginale;
  }
}
