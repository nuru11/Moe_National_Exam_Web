import { QuestionResponse } from '@/lib/types';

export function hasInstructionNote(question: QuestionResponse): boolean {
    return Boolean(question.instruction?.trim()) || Boolean(question.instructionImage?.trim());
}

export function hasSameNoteAs(question: QuestionResponse, other: QuestionResponse): boolean {
    return (question.instruction ?? '').trim() === (other.instruction ?? '').trim()
        && (question.instructionImage ?? '').trim() === (other.instructionImage ?? '').trim();
}

/** True for the first question of a shared instruction note, including question 1. */
export function isNoteBlockStart(questions: QuestionResponse[], index: number): boolean {
    if (index < 0 || index >= questions.length) return false;
    if (!hasInstructionNote(questions[index])) return false;
    if (index === 0) return true;
    return !hasSameNoteAs(questions[index], questions[index - 1]);
}
