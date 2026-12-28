import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Posts } from './posts';

describe('Posts', () => {
  let component: Posts;
  let fixture: ComponentFixture<Posts>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Posts],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Posts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should load and display posts from the API', () => {
    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts');
    req.flush([
      { userId: 1, id: 1, title: 'Titre de test', body: 'Contenu de test' }
    ]);

    fixture.detectChanges();

    expect(component.posts().length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Titre de test');
    expect(fixture.nativeElement.textContent).toContain('Contenu de test');
  });

  it('should show an error message when the API fails', () => {
    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts');
    req.flush('Erreur serveur', { status: 500, statusText: 'Server Error' });

    fixture.detectChanges();

    expect(component.error()).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Impossible de charger les articles');
  });
});
