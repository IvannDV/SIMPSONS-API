import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CharacterDetailPage } from './character-detail.page';

const routes: Routes = [
  {
    path: ':id',
    component: CharacterDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CharacterDetailPageRoutingModule {}
