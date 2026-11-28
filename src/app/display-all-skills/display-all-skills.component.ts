import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfollioServiceService } from '../portfollio-service.service';

@Component({
  selector: 'app-display-all-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './display-all-skills.component.html',
  styleUrls: ['./display-all-skills.component.css']
})
export class DisplayAllSkillsComponent {

  skills: any = [];

  isLoading = true;
  errorMsg: string = '';
  primaryExpanded: boolean = true;
  secondaryExpanded: boolean = true;
  learningExpanded: boolean = true;

  constructor(
    private service: PortfollioServiceService,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.service.getAllSkills().subscribe({
      next: (response) => {
        this.skills = response;
        if (this.skills.length === 0) {
          this.errorMsg = 'No skills found';
        }
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: () => {
        this.errorMsg = 'Unable to fetch skills';
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  expandedSection: string | null = 'Primary';

  toggleSection(section: string): void {
    this.expandedSection = this.expandedSection === section ? null : section;
  }

  getPrimarySkills(): any[] {
    return this.skills.filter((skill: any) => skill.proficiency === 'Primary');
  }

  getSecondarySkills(): any[] {
    return this.skills.filter((skill: any) => skill.proficiency === 'Secondary');
  }
  getLearningSkills(): any[] {
    return this.skills.filter((skill: any) => skill.proficiency === 'Learning');
  }
}
