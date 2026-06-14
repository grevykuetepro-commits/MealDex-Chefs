import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-add',
  templateUrl: './chef-add.component.html',
  styleUrls: ['./chef-add.component.css']
})
export class ChefAddComponent {
  constructor(private chefsService: ChefsService, private router: Router) {}

  onChefSaved(chef: Chef): void {
    const { id, ...chefSansId } = chef;
    this.chefsService.addChef(chefSansId).subscribe(savedChef => {
      this.router.navigate(['/chef', savedChef.id]);
    });
  }

  onChefCanceled(): void {
    this.router.navigate(['/chefs']);
  }
}
