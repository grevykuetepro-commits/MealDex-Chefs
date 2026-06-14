import { Pipe, PipeTransform } from '@angular/core';
import { Chef } from '../models/chef.model';

@Pipe({
  name: 'trierExperience'
})
export class TrierExperiencePipe implements PipeTransform {

  transform(chefs: Chef[] | null, direction: 'asc' | 'desc' | '' = ''): Chef[] {
    if (!chefs) return [];
    if (!direction) return chefs;

    const sorted = [...chefs];
    sorted.sort((a, b) => direction === 'asc'
      ? a.experienceYears - b.experienceYears
      : b.experienceYears - a.experienceYears);
    return sorted;
  }

}
