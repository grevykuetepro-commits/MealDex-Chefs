import { Pipe, PipeTransform } from '@angular/core';
import { Chef } from '../models/chef.model';

@Pipe({
  name: 'filtreChefs'
})
export class FiltreChefsPipe implements PipeTransform {

  transform(chefs: Chef[] | null, recherche: string = '', specialite: string = ''): Chef[] {
    if (!chefs) return [];

    const terme = recherche.trim().toLowerCase();

    return chefs.filter(chef => {
      const matchNom = !terme || chef.fullName.toLowerCase().includes(terme);
      const matchSpecialite = !specialite || chef.speciality === specialite;
      return matchNom && matchSpecialite;
    });
  }

}
