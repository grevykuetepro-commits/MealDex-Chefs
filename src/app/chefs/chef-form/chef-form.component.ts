import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';
import { experienceValidator } from '../chef.validators';

@Component({
  selector: 'app-chef-form',
  templateUrl: './chef-form.component.html',
  styleUrls: ['./chef-form.component.css']
})
export class ChefFormComponent {
  @Input() chef: Chef | null = null;
  @Output() saved = new EventEmitter<Chef>();
  @Output() canceled = new EventEmitter<void>();

  specialities: string[] = [];

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    photo: ['', Validators.required],
    speciality: ['', Validators.required],
    experienceYears: [0, [Validators.required, experienceValidator(0, 50)]],
    bio: [''],
    signatureDish: ['']
  });

  constructor(private fb: FormBuilder, private chefsService: ChefsService) {}

  get isEditMode(): boolean {
    return this.chef !== null;
  }

  ngOnInit() {
    this.chefsService.getSpecialities().subscribe(s => this.specialities = s);
  }

  ngOnChanges() {
    if (this.chef) {
      this.form.patchValue(this.chef); // pré-remplir le formulaire avec les données du chef à éditer
    } else {
      this.form.reset();
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;
    const chefToSave: Chef = {
      id: this.chef?.id ?? '',
      fullName: v.fullName!,
      photo: v.photo!,
      speciality: v.speciality!,
      experienceYears: v.experienceYears || 0,
      bio: v.bio || '',
      signatureDish: v.signatureDish || ''
    };
    this.saved.emit(chefToSave);
  }
}
