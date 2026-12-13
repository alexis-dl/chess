import { Injectable } from '@angular/core';
import type { Lesson } from '../lessons/lesson.model';

const STORAGE_KEY = 'chess.lessonExercises';

/**
 * Exercises passed by the player (kept in the browser). A lesson with
 * exercises is validated once all of them are passed.
 */
@Injectable({
  providedIn: 'root',
})
export class LessonProgressService {
  private passed = this.read();

  isPassed(lesson: Lesson, index: number): boolean {
    return this.passed.has(key(lesson, index));
  }

  markPassed(lesson: Lesson, index: number): void {
    this.passed.add(key(lesson, index));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...this.passed]));
    } catch {
      // storage unavailable: kept for this visit only
    }
  }

  /** All the lesson's exercises are passed (false without exercises). */
  isValidated(lesson: Lesson): boolean {
    const count = lesson.exercises?.length ?? 0;
    return (
      count > 0 &&
      lesson.exercises!.every((_, index) => this.isPassed(lesson, index))
    );
  }

  private read(): Set<string> {
    try {
      const ids: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return new Set(Array.isArray(ids) ? ids.map(String) : []);
    } catch {
      return new Set();
    }
  }
}

function key(lesson: Lesson, index: number): string {
  return `${lesson.id}#${index}`;
}
