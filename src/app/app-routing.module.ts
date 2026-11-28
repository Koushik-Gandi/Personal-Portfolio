import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ExperienceComponent } from './experience/experience.component';
import { AddSkillComponent } from './add-skill/add-skill.component';
import { DisplayAllSkillsComponent } from './display-all-skills/display-all-skills.component';
import { EducationComponent } from './education/education.component';
import { WelcomeComponent } from './welcome/welcome.component';

export const routes: Routes = [
  { path: '', component: WelcomeComponent, title: 'Welcome', data: { animation: 'WelcomePage' } },
  { path: 'welcome', component: WelcomeComponent, title: 'Welcome', data: { animation: 'WelcomePage' } },
  { path: 'about', title: 'About', component: HomeComponent, data: { animation: 'AboutPage' } },
  { path: 'experience', title: 'Experience', component: ExperienceComponent, data: { animation: 'ExperiencePage' } },
  { path: 'add-skill', title: 'Add Skill', component: AddSkillComponent, data: { animation: 'AddSkillPage' } },
  { path: 'technical-skills', title: 'Skills', component: DisplayAllSkillsComponent, data: { animation: 'SkillsPage' } },
  { path: 'education', title: 'Education and Certifications', component: EducationComponent, data: { animation: 'EducationPage' } },
  { path: '**', redirectTo: '/', pathMatch: 'full' }
];
