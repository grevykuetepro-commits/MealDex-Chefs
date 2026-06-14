import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';

export interface ChefStats {
  total: number;
  experienceMoyenne: number;
  chefPlusExperimente: Chef | null;
}

@Component({
  selector: 'app-chef-list',
  templateUrl: './chef-list.component.html',
  styleUrls: ['./chef-list.component.css']
})
export class ChefListComponent {

  chefs$: Observable<Chef[]> = new Observable<Chef[]>();
  specialities$: Observable<string[]> = new Observable<string[]>();
  stats$: Observable<ChefStats> = new Observable<ChefStats>();

  recherche = '';
  specialite = '';
  triExperience: 'asc' | 'desc' | '' = '';

  constructor(private router: Router, private chefsService: ChefsService) { }

  ngOnInit() {
    this.chefs$ = this.chefsService.getChefs();
    this.specialities$ = this.chefsService.getSpecialities();

    this.stats$ = this.chefs$.pipe(
      map(chefs => {
        const total = chefs.length;
        const experienceMoyenne = total
          ? chefs.reduce((somme, c) => somme + (c.experienceYears || 0), 0) / total
          : 0;
        const chefPlusExperimente = total
          ? chefs.reduce((max, c) => (c.experienceYears || 0) > (max.experienceYears || 0) ? c : max, chefs[0])
          : null;
        return { total, experienceMoyenne, chefPlusExperimente };
      })
    );
  }

  goToChefDetail(chefId: string) {
    this.router.navigate(['/chef', chefId]);
  }

  trierPar(direction: 'asc' | 'desc') {
    this.triExperience = this.triExperience === direction ? '' : direction;
  }
}
