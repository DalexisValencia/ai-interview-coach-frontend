export interface Evaluation {
    grammar: number;
    vocabulary: number;
    clarity: number;
    fluency: number;
    relevance: number;
    strengths: string[];
    improvements: string[],
    better_answer: string;
} 

export interface Answers {
    question: string;
    response: string;
    evaluation: Evaluation;
}

export interface Interview {
    interview_type: string;
    answers: Answers[];
}

export interface InterviewHistoryResponse  {
    sessions: Interview[];
}

export interface EvaluateAnswerRequest {
    question: string;
    response: string;
}