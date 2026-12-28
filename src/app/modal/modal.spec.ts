import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Modal } from './modal';

@Component({
  imports: [Modal],
  template: `
    <app-modal [(open)]="isOpen">
      <h3 modal-title>Titre projeté</h3>
      <p>Contenu projeté</p>
    </app-modal>
  `
})
class ModalHost {
  isOpen = signal(true);
}

describe('Modal', () => {
  let fixture: ComponentFixture<ModalHost>;
  let host: ModalHost;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalHost],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(host).toBeTruthy();
  });

  it('should render projected title and content when open', () => {
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.modal-title')?.textContent).toContain('Titre projeté');
    expect(el.querySelector('.modal-content')?.textContent).toContain('Contenu projeté');
  });

  it('should close when clicking the close button', () => {
    const closeButton = fixture.nativeElement.querySelector('.modal-close') as HTMLButtonElement;

    closeButton.click();
    fixture.detectChanges();

    expect(host.isOpen()).toBe(false);
    expect(fixture.nativeElement.querySelector('.modal')).toBeNull();
  });
});
