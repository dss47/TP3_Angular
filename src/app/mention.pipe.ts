import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mention',
  standalone: true
})
export class MentionPipe implements PipeTransform {
  transform(score: number): string {
    if (score >= 18) return 'Excellent';
    if (score >= 16) return 'Very Good';
    if (score >= 14) return 'Good';
    if (score >= 10) return 'Passable';
    return 'Fail';
  }
}
