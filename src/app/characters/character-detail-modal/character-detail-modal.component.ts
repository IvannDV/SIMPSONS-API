import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { SimpsonsService } from '../../services/simpsons';
import { SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-character-detail-modal',
  templateUrl: './character-detail-modal.component.html',
  styleUrls: ['./character-detail-modal.component.scss'],
  standalone: false,
})
export class CharacterDetailModalComponent implements OnInit {
  @Input() character: any;

  constructor(
    private modalController: ModalController,
    private simpsonsService: SimpsonsService
  ) { }

  ngOnInit() {
  }

  closeModal() {
    this.modalController.dismiss();
  }

  getCharacterImage(portraitPath: string): SafeUrl {
    return this.simpsonsService.getImageUrl(portraitPath, '500');
  }

}
