import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Chef } from 'src/app/core/models/chef.model';
import { ChefsService } from '../chefs.service';

@Component({
  selector: 'app-chef-detail',
  templateUrl: './chef-detail.component.html',
  styleUrls: ['./chef-detail.component.css']
})
export class ChefDetailComponent {
  chef$: Observable<Chef> = new Observable<Chef>();

  constructor(private route: ActivatedRoute, private chefsService: ChefsService, private router: Router) { }

  ngOnInit() {
    const chefId: string | null = this.route.snapshot.paramMap.get('id');
    if (chefId) {
      this.chef$ = this.chefsService.getChefById(chefId);
    }
  }

  onChefDeleted(id: string) {
    if (confirm('Voulez-vous vraiment supprimer ce chef ?')) {
      this.chefsService.deleteChef(id).subscribe(() => {
        this.router.navigate(['/chefs']);
      });
    }
  }
}
