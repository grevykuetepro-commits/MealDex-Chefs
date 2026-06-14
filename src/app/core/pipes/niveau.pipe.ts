import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'niveau'
})
export class NiveauPipe implements PipeTransform {

  transform(experienceYears: number | string | null | undefined): string {
    const n = Number(experienceYears ?? 0);
    if (n < 3) return 'Débutant';
    if (n <= 10) return 'Confirmé';
    return 'Expert';
  }

}
