import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignupData, SignupForm } from './signup-form';

describe('SignupForm', () => {
  let component: SignupForm;
  let fixture: ComponentFixture<SignupForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignupForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SignupForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit trimmed values when the form is valid', () => {
    const saved: SignupData[] = [];
    component.save.subscribe(data => saved.push(data));

    component.email.set('  zakaria@test.com  ');
    component.name.set('  Zakaria  ');
    component.onSubmit(new Event('submit'));

    expect(saved).toEqual([{ email: 'zakaria@test.com', name: 'Zakaria' }]);
  });

  it('should not emit when the email is invalid', () => {
    const saved: SignupData[] = [];
    component.save.subscribe(data => saved.push(data));

    component.email.set('pas-un-email');
    component.name.set('Zakaria');
    component.onSubmit(new Event('submit'));

    expect(saved).toEqual([]);
    expect(component.emailError()).toBe("Format d'email invalide");
    expect(component.isValid()).toBe(false);
  });

  it('should update the name model', () => {
    component.name.set('Ali');

    expect(component.name()).toBe('Ali');
  });
});
