import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfollioServiceService } from '../portfollio-service.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {

  educationList: any[] = [];
  isLoading = true;
  hasLoadError = false;

  constructor(
    private service: PortfollioServiceService,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.service.getEducationData().subscribe({
      next: (response) => {
        this.educationList = response;
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: () => {
        this.hasLoadError = true;
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      }
    });
  }
}
