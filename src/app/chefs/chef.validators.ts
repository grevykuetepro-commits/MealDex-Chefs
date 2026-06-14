import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function experienceValidator(min: number = 0, max: number = 50): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;
    if (valeur === null || valeur === '' || valeur === undefined) {
      return null; // on laisse "required" gérer le vide
    }
    const experience = Number(valeur);
    return experience >= min && experience <= max
      ? null
      : { experienceInvalide: true };
  };
}
