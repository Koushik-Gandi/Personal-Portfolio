import { ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent implements OnDestroy {
  readonly words = ['Developer', 'Engineer', 'Creator', 'Problem Solver'];
  currentWordIndex = 0;
  displayedWord = this.words[0];
  private wordRotationId?: ReturnType<typeof setInterval>;

  constructor(private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.startWordRotation();
  }

  private startWordRotation(): void {
    this.wordRotationId = setInterval(() => {
      this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
      this.displayedWord = this.words[this.currentWordIndex];
      this.changeDetectorRef.detectChanges();
    }, 1800);
  }

  ngOnDestroy(): void {
    if (this.wordRotationId) {
      clearInterval(this.wordRotationId);
    }
  }
}
