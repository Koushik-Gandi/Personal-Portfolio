/// <reference types="jasmine" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { DisplayAllSkillsComponent } from './display-all-skills.component';

describe('DisplayAllSkillsComponent', () => {
  let component: DisplayAllSkillsComponent;
  let fixture: ComponentFixture<DisplayAllSkillsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DisplayAllSkillsComponent, HttpClientTestingModule]
    });
    fixture = TestBed.createComponent(DisplayAllSkillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
