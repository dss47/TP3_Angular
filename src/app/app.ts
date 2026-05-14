import { Component, OnInit } from '@angular/core';
import { Contact } from './contact.interface';
import { ContactService } from './contact.service';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact.component';
import { ListeContactsComponent } from './liste-contacts/liste-contacts.component';
import { StatsContactsComponent } from './stats-contacts/stats-contacts.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ListeContactsComponent,
    FormulaireContactComponent,
    StatsContactsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    console.log('App initialized. Contacts:', this.contactService.getAll().length);
  }

  onContactAjoute(contact: Contact): void {
    this.contactService.ajouter(contact);
  }
}
