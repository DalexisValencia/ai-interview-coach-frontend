import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators, 
} from '@angular/forms';

import { InterviewService } from '../../../../core/services/interview';
import { EvaluateAnswerRequest, Evaluation } from '../../../../models/interviews.models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-answer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './answer-form.html',
  styleUrl: './answer-form.scss',
})
export class AnswerForm {
  private fb = inject(FormBuilder);
  private interviewService = inject(InterviewService);

  loading = signal(false);
  error = signal<string | null>(null);
  evaluation = signal<Evaluation | null>(null);

  answerForm = this.fb.group({
    answer: [
      '',
      [
        Validators.required,
        Validators.minLength(20)
      ]
    ]
  });

  onSubmit() {
    if (this.answerForm.invalid) {
      this.answerForm.markAllAsTouched(); // Make all controls touched, allowing the validation messages to appear
      return;
    }

    this.loading.set(true)
    this.error.set(null);
    this.evaluation.set(null);

    const payload: EvaluateAnswerRequest = {
      question: "Explain dependency injection",
      response: this.answerForm.controls.answer.value!
    }

    this.interviewService.evaluateAnswer(payload)
    .pipe(
      takeUntilDestroyed()
    )
    .subscribe({
      next: (response) => {
        this.evaluation.set(response);
        this.loading.set(false);
      },
      error: (er) => {
        console.log(er);
        this.error.set('Something went wrong. Please try again.');
        this.loading.set(false)
      },
      complete: () => {
        console.log('This always is executed?')
      }
    })

    const formValue = this.answerForm.getRawValue();

    console.log('Your submitted value is: ', formValue.answer)
  }
}
