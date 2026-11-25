import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgComponentsLibraryModule } from '@bricks/ng-components';

@Component({
  selector: 'app-not-found',
  imports: [NgComponentsLibraryModule],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  private readonly router = inject(Router);

  goHome(): void {
    void this.router.navigateByUrl('/');
  }
}
