import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SimpsonsService } from '../services/simpsons';
import { SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-character-detail',
  templateUrl: './character-detail.page.html',
  styleUrls: ['./character-detail.page.scss'],
  standalone: false,
})
export class CharacterDetailPage implements OnInit {
  character: any = null;
  loading: boolean = true;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private simpsonsService: SimpsonsService
  ) { }

  ngOnInit() {
    this.loadCharacterDetail();
  }

  loadCharacterDetail() {
    this.route.params.subscribe((params) => {
      const characterId = params['id'];
      if (characterId) {
        this.simpsonsService.getCharacterById(characterId).subscribe(
          (data: any) => {
            this.character = data;
            this.loading = false;
          },
          (error) => {
            console.error('Error cargando personaje:', error);
            this.error = 'No se pudo cargar la información del personaje';
            this.loading = false;
          }
        );
      }
    });
  }

  getCharacterImage(portraitPath: string): SafeUrl {
    return this.simpsonsService.getImageUrl(portraitPath, '500');
  }

  retry() {
    this.loadCharacterDetail();
  }

}
