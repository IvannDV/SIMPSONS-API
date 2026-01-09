import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private router: Router) {}

  navigateTo(page: string) {
    this.router.navigate([`/${page}`]);
  }

  onSearch(event: any) {
    const searchTerm = event.detail.value;
    console.log('Búsqueda:', searchTerm);
    // Aquí puedes implementar la lógica de búsqueda
  }

}
