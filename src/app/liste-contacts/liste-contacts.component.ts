import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact.service';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol.directive';
import { HighlightDirective } from '../highlight.directive';
import { InitialesPipe } from '../initiales.pipe';
import { MentionPipe } from '../mention.pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [
    CommonModule,
    SurvolDirective,
    HighlightDirective,
    InitialesPipe,
    MentionPipe
  ],
  templateUrl: './liste-contacts.component.html',
  styleUrl: './liste-contacts.component.css'
})
export class ListeContactsComponent {
  filtreActif: boolean | null = null;
  today = new Date();

  constructor(private contactService: ContactService) {}

  get contacts(): Contact[] {
    return this.contactService.getAll();
  }

  get contactsFiltres(): Contact[] {
    const contacts = this.contacts;
    if (this.filtreActif === null) return contacts;
    return contacts.filter(c => c.actif === this.filtreActif);
  }

  supprimer(email: string): void {
    this.contactService.supprimer(email);
  }

  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
  }
}
