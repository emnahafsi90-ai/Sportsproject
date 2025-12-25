import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchInfo7Component } from './match-info7.component';

describe('MatchInfo7Component', () => {
  let component: MatchInfo7Component;
  let fixture: ComponentFixture<MatchInfo7Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchInfo7Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatchInfo7Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
