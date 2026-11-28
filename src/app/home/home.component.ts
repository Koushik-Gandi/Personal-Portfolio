import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfollioServiceService } from '../portfollio-service.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  details: any = {
    title: '',
    greeting: '',
    intro: '',
    frontendStory: '',
    bridgeRole: '',
    philosophy: '',
    closing: '',
    linkedInUrl: '',
    email: '',
    github: ''
  };
  isLoading = true;
  dataLoadError = false;

  constructor(private service: PortfollioServiceService,
    private sanitizer: DomSanitizer,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.service.getProfileData().subscribe({
      next: (response) => {
        if (response.length > 0) {
          this.details = response[0];
        } else {
          this.dataLoadError = true;
        }
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: () => {
        this.dataLoadError = true;
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  getSafeHtml(content: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(content);
  }

}
