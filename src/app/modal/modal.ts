import { Component, HostListener, model } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.scss'
})
export class Modal {

  // Ouverture / fermeture liée au parent : [(open)]="isModalOpen"
  open = model(false);

  close() {
    this.open.set(false);
  }

  onBackdropClick() {
    this.close();
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) {
      this.close();
    }
  }
}
