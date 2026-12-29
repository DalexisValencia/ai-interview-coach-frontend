import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnswerEvaluation } from './answer-evaluation';

describe('AnswerEvaluation', () => {
  let component: AnswerEvaluation;
  let fixture: ComponentFixture<AnswerEvaluation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnswerEvaluation],
    }).compileComponents();

    fixture = TestBed.createComponent(AnswerEvaluation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
