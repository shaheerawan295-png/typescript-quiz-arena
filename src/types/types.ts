export interface Question{
    id:number;
    question:string;
    options:string[];
    correctAnswer:string;
}

export type QuizStatus  ='NOT_STARTED' | 'PLAYING' | 'COMPLETED';
