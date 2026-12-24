import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Bookmark {
  id: number;
  url: string;
  createdAt: string;
}

function getUserId(): string {
  let id = localStorage.getItem('userId');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('userId', id);
  }
  return id;
}

@Injectable({ providedIn: 'root' })
export class BookmarkService {
  private http = inject(HttpClient);
  private headers = { 'X-User-Id': getUserId() };

  // gives you isLoading(), error(), value() and reload()
  bookmarks = httpResource<Bookmark[]>(() => ({
    url: '/bookmarks',
    headers: this.headers,
  }));

  add(url: string) {
    return this.http.post('/bookmarks', {url}, { headers: this.headers });
  }

  remove(id: number) {
    return this.http.delete(`/bookmarks/${id}`, { headers: this.headers });
  }
}