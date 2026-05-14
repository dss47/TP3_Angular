import { Injectable } from '@angular/core';
import { Contact } from './contact.interface';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contacts: Contact[] = [
    { nom: 'Ahmed Benali', email: 'ahmed@ma', actif: true, score: 16, role: 'admin' },
    { nom: 'Sara Alami', email: 'sara@ma', actif: false, score: 8, role: 'user' },
    { nom: 'Omar Tazi', email: 'omar@ma', actif: true, score: 18, role: 'admin' },
    { nom: 'Laila Rami', email: 'laila@ma', actif: true, score: 11, role: 'guest' },
    { nom: 'Youssef El', email: 'youssef@ma', actif: false, score: 6, role: 'user' }
  ];

  getAll(): Contact[] {
    return this.contacts;
  }

  getActifs(): Contact[] {
    return this.contacts.filter(c => c.actif);
  }

  getByRole(role: Contact['role']): Contact[] {
    return this.contacts.filter(c => c.role === role);
  }

  getScoreMoyen(): number {
    if (this.contacts.length === 0) return 0;
    const total = this.contacts.reduce((sum, c) => sum + c.score, 0);
    return Math.round(total / this.contacts.length);
  }

  ajouter(contact: Contact): void {
    this.contacts = [...this.contacts, contact];
  }

  supprimer(email: string): void {
    this.contacts = this.contacts.filter(c => c.email !== email);
  }

  toggleActif(email: string): void {
    this.contacts = this.contacts.map(c =>
      c.email === email ? { ...c, actif: !c.actif } : c
    );
  }
}
