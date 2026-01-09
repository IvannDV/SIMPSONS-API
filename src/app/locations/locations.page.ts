import { Component, OnInit } from '@angular/core';
import { SimpsonsService } from '../services/simpsons';
import { SafeUrl } from '@angular/platform-browser';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-locations',
  templateUrl: './locations.page.html',
  styleUrls: ['./locations.page.scss'],
  standalone: false,
})
export class LocationsPage implements OnInit {
  locations: any[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(
    private simpsonsService: SimpsonsService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.loadLocations();
  }

  loadLocations() {
    this.loading = true;
    this.error = '';
    this.simpsonsService.getLocations().subscribe(
      (data: any) => {
        console.log('Datos de locaciones:', data);
        // La API retorna {count, next, prev, pages, results}
        this.locations = (data.results || []).slice(0, 50);
        this.loading = false;
      },
      (error) => {
        console.error('Error al cargar locaciones:', error);
        this.error = 'No se pudieron cargar las locaciones';
        this.loading = false;
      }
    );
  }

  getLocationImage(imagePath: string): SafeUrl {
    return this.simpsonsService.getImageUrl(imagePath, '500');
  }

  async openLocationDetail(location: any) {
    const alert = await this.alertController.create({
      header: location.name,
      message: `
        <div style="text-align: left; padding: 10px 0;">
          ${location.image_path ? `<img src="https://cdn.thesimpsonsapi.com/300${location.image_path}" style="width: 100%; border-radius: 8px; margin-bottom: 15px;" />` : ''}
          <p><strong>Ciudad:</strong> ${location.town || 'N/A'}</p>
          <p><strong>Uso:</strong> ${location.use || 'N/A'}</p>
        </div>
      `,
      buttons: ['Cerrar'],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  retry() {
    this.loadLocations();
  }
}
