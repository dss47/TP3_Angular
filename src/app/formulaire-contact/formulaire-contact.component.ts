import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.component.html',
  styleUrl: './formulaire-contact.component.css'
})
export class FormulaireContactComponent {
  @Output() contactAjoute = new EventEmitter<Contact>();

  nom = '';
  email = '';
  score = 10;
  role: Contact['role'] = 'user';
  actif = true;

  ajouter(): void {
    const contact: Contact = {
      nom: this.nom.trim(),
      email: this.email.trim(),
      actif: this.actif,
      score: Number(this.score),
      role: this.role
    };

    if (!contact.nom || !contact.email) return;

    this.contactAjoute.emit(contact);
    this.reset();
  }

  private reset(): void {
    this.nom = '';
    this.email = '';
    this.score = 10;
    this.role = 'user';
    this.actif = true;
  }
}
