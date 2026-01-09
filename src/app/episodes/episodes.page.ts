import { Component, OnInit } from '@angular/core';
import { SimpsonsService } from '../services/simpsons';
import { SafeUrl } from '@angular/platform-browser';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-episodes',
  templateUrl: './episodes.page.html',
  styleUrls: ['./episodes.page.scss'],
  standalone: false,
})
export class EpisodesPage implements OnInit {
  episodes: any[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(
    private simpsonsService: SimpsonsService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.loadEpisodes();
  }

  loadEpisodes() {
    this.loading = true;
    this.error = '';
    this.simpsonsService.getEpisodes().subscribe(
      (data: any) => {
        console.log('Datos de episodios:', data);
        // La API retorna {count, next, prev, pages, results}
        this.episodes = (data.results || []).slice(0, 50);
        this.loading = false;
      },
      (error) => {
        console.error('Error al cargar episodios:', error);
        this.error = 'No se pudieron cargar los episodios';
        this.loading = false;
      }
    );
  }

  getEpisodeImage(imagePath: string): SafeUrl {
    return this.simpsonsService.getImageUrl(imagePath, '500');
  }

  async openEpisodeDetail(episode: any) {
    let message = '';
    
    if (episode.image_path) {
      message += `<img src="https://cdn.thesimpsonsapi.com/300${episode.image_path}" style="width: 100%; border-radius: 8px; margin-bottom: 15px;" /><br>`;
    }
    
    message += `<strong>Fecha de emisión:</strong> ${episode.airdate || 'N/A'}<br><br>`;
    
    if (episode.synopsis) {
      message += `<strong>Sinopsis:</strong><br>${episode.synopsis}`;
    }

    const alert = await this.alertController.create({
      header: episode.name,
      subHeader: `Temporada ${episode.season} - Episodio ${episode.episode_number}`,
      message: message,
      buttons: ['Cerrar'],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  retry() {
    this.loadEpisodes();
  }
}
