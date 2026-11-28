import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfollioServiceService } from '../portfollio-service.service';
import { Experience } from '../models/experience';
import { Project } from '../models/project';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
 
  selectedTab: 'experience' | 'projects' = 'experience';
  experience: Experience[] = [];
  projects: Project[] = [];
  experienceLoading = true;
  projectsLoading = true;
  experienceLoadError = false;
  projectsLoadError = false;

  constructor(private service: PortfollioServiceService,
    private sanitizer: DomSanitizer,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.service.getExperienceData().subscribe({
      next: (data) => {
        this.experience = data;
        this.experienceLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => {
        console.error('Error loading JSON data', err);
        this.experienceLoading = false;
        this.experienceLoadError = true;
        this.changeDetectorRef.markForCheck();
      }
    });

    this.service.getProjectsData().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.projectsLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: (err) => {
        console.error('Error loading project data', err);
        this.projectsLoading = false;
        this.projectsLoadError = true;
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  getSafeHtml(content: string): SafeHtml {
      return this.sanitizer.bypassSecurityTrustHtml(content);
    }

}
