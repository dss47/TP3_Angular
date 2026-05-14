import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact.service';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-stats-contacts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-contacts.component.html',
  styleUrl: './stats-contacts.component.css'
})
export class StatsContactsComponent {
  constructor(private contactService: ContactService) {}

  get contacts(): Contact[] {
    return this.contactService.getAll();
  }

  get totalActifs(): number {
    return this.contactService.getActifs().length;
  }

  get tauxActivite(): number {
    if (this.contacts.length === 0) return 0;
    return Math.round((this.totalActifs / this.contacts.length) * 100);
  }

  get scoreMoyen(): number {
    return this.contactService.getScoreMoyen();
  }

  get couleurBarre(): string {
    if (this.tauxActivite >= 70) return '#4caf50';
    if (this.tauxActivite >= 40) return '#ff9800';
    return '#f44336';
  }
}
