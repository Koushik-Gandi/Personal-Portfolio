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

  educationList:any = [];

  constructor(
    private service: PortfollioServiceService,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.service.getEducationData().subscribe((response) => {
      this.educationList = response;
      this.changeDetectorRef.markForCheck();
      }); 
  }
}
