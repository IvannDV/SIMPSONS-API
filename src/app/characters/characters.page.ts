import { Component, OnInit } from '@angular/core';
import { SimpsonsService } from '../services/simpsons';
import { SafeUrl } from '@angular/platform-browser';
import { ModalController } from '@ionic/angular';
import { CharacterDetailModalComponent } from './character-detail-modal/character-detail-modal.component';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.page.html',
  styleUrls: ['./characters.page.scss'],
  standalone: false,
})
export class CharactersPage implements OnInit {
  characters: any[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(
    private simpsonsService: SimpsonsService,
    private modalController: ModalController
  ) { }

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters() {
    this.loading = true;
    this.error = '';
    this.simpsonsService.getCharacters().subscribe(
      (data: any) => {
        console.log('Datos de personajes:', data);
        // La API retorna {count, next, prev, pages, results}
        this.characters = (data.results || []).slice(0, 50);
        this.loading = false;
      },
      (error) => {
        console.error('Error al cargar personajes:', error);
        this.error = 'No se pudieron cargar los personajes';
        this.loading = false;
      }
    );
  }

  getCharacterImage(portraitPath: string): SafeUrl {
    return this.simpsonsService.getImageUrl(portraitPath, '500');
  }

  async openCharacterDetail(character: any) {
    const modal = await this.modalController.create({
      component: CharacterDetailModalComponent,
      componentProps: {
        character: character
      },
      cssClass: 'character-detail-modal',
      breakpoints: [0, 0.5, 1],
      initialBreakpoint: 0.9
    });
    return await modal.present();
  }

  retry() {
    this.loadCharacters();
  }

}
