import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ChefListComponent } from './chef-list/chef-list.component';
import { ChefDetailComponent } from './chef-detail/chef-detail.component';
import { ChefFormComponent } from './chef-form/chef-form.component';
import { ChefAddComponent } from './chef-add/chef-add.component';
import { ChefEditComponent } from './chef-edit/chef-edit.component';

import { FiltreChefsPipe } from '../core/pipes/filtre-chefs.pipe';
import { NiveauPipe } from '../core/pipes/niveau.pipe';
import { TrierExperiencePipe } from '../core/pipes/trier-experience.pipe';

import { authGuard } from '../core/guards/auth.guard';

const chefsRoutes: Routes = [
  { path: 'chefs', component: ChefListComponent },
  { path: 'chef/add', component: ChefAddComponent, canActivate: [authGuard] },
  { path: 'chef/:id/edit', component: ChefEditComponent, canActivate: [authGuard] },
  { path: 'chef/:id', component: ChefDetailComponent },
];

@NgModule({
  declarations: [
    ChefListComponent,
    ChefDetailComponent,
    ChefFormComponent,
    ChefAddComponent,
    ChefEditComponent,
    FiltreChefsPipe,
    NiveauPipe,
    TrierExperiencePipe,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(chefsRoutes),
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class ChefsModule { }
