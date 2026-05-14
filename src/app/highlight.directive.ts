import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input() isActive = false;

  @HostBinding('class.active')
  get active(): boolean {
    return this.isActive;
  }

  @HostBinding('class.hovered')
  isHovered = false;

  @HostBinding('style.boxShadow')
  get shadow(): string {
    return this.isHovered ? '0 2px 8px rgba(0,0,0,0.2)' : 'none';
  }

  @HostListener('mouseenter')
  onEnter(): void {
    this.isHovered = true;
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.isHovered = false;
  }
}
