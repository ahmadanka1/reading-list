import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { BookmarkService } from '../bookmark.service';

@Component({
  selector: 'app-reading-list',
  imports: [],
  templateUrl: './reading-list.html',
  styleUrl: './reading-list.css',
})
export class ReadingList {
  service = inject(BookmarkService);
bookmarks = this.service.bookmarks;
actionError = signal('');

add(input: HTMLInputElement) {
  this.actionError.set('');
  this.service.add(input.value).subscribe({
    next: () => {
      input.value = '';
      this.bookmarks.reload();
    },
    error: (e: HttpErrorResponse) => {
      const reason = e.error?.message ?? 'the server did not respond';
      this.actionError.set(`Could not add the link: ${reason}. Check it and try again.`);
    },
  });
}

remove(id: number) {
  this.actionError.set('');
  this.service.remove(id).subscribe({
    next: () => {
      this.bookmarks.reload();
    },
    error: (e: HttpErrorResponse) => {
        this.actionError.set('Could not remove the link. Check that the server is running, then try again.');
    },
  })
}
}
