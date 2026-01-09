import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CharactersPageRoutingModule } from './characters-routing.module';

import { CharactersPage } from './characters.page';
import { CharacterDetailModalComponent } from './character-detail-modal/character-detail-modal.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonicModule,
    CharactersPageRoutingModule
  ],
  declarations: [CharactersPage, CharacterDetailModalComponent]
})
export class CharactersPageModule {}
