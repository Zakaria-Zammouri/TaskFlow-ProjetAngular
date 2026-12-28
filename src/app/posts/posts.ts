import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.scss'
})
export class Posts implements OnInit {

  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  posts = signal<Post[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  visibleCount = signal(6);
  visiblePosts = computed(() => this.posts().slice(0, this.visibleCount()));

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<Post[]>(this.apiUrl).subscribe({
      next: data => {
        this.posts.set(data);
        this.visibleCount.set(6);
        this.loading.set(false);
      },
      error: () => {
        this.error.set("Impossible de charger les articles pour le moment.");
        this.loading.set(false);
      }
    });
  }

  showMore() {
    this.visibleCount.update(count => count + 6);
  }
}
