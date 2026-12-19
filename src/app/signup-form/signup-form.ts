import { Component, computed, model, output, signal } from '@angular/core';

export interface SignupData {
  email: string;
  name: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-signup-form',
  standalone: true,
  imports: [],
  templateUrl: './signup-form.html',
  styleUrl: './signup-form.scss'
})
export class SignupForm {

  // ── Email : état local avec signal() ──────────────────────────
  email = signal('');

  // signal() : savoir si l'utilisateur a déjà touché le champ
  emailTouched = signal(false);

  // computed() : erreur recalculée automatiquement quand email change
  emailError = computed(() => {
    const value = this.email().trim();

    if (!value) {
      return "L'email est obligatoire";
    }

    if (!EMAIL_PATTERN.test(value)) {
      return "Format d'email invalide";
    }

    return '';
  });

  // ── Nom : liaison bidirectionnelle avec model() ───────────────
  // Le parent fait [(name)]="userName" : chaque saisie met à jour
  // le signal userName du parent, et inversement.
  name = model('');

  nameTouched = signal(false);

  nameError = computed(() =>
    this.name().trim() ? '' : 'Le nom est obligatoire'
  );

  // ── Validation globale + envoi ────────────────────────────────
  isValid = computed(() =>
    !this.emailError() && !this.nameError()
  );

  save = output<SignupData>();

  onEmailInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.email.set(value);
  }

  onNameInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    // model() est un WritableSignal : on peut le mettre à jour
    this.name.set(value);
  }

  onSubmit(event: Event) {
    event.preventDefault();

    this.emailTouched.set(true);
    this.nameTouched.set(true);

    if (!this.isValid()) {
      return;
    }

    this.save.emit({
      email: this.email().trim(),
      name: this.name().trim()
    });
  }
}
