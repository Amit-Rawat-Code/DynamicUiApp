import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LayoutStateService {

  private layoutSubject = new BehaviorSubject<any[]>([]);
  layout$ = this.layoutSubject.asObservable();

  history: string[] = [];
  redoStack: string[] = [];

  setLayout(layout: any[]) {
    this.layoutSubject.next(layout);
  }

  getLayout() {
    return this.layoutSubject.getValue();
  }

  saveState() {
    const snapshot = JSON.stringify(this.getLayout());

    if (
      this.history.length === 0 ||
      this.history[this.history.length - 1] !== snapshot
    ) {
      this.history.push(snapshot);
      this.redoStack = [];
    }
  }

  undo() {
    if (this.history.length > 1) {
      const current = this.history.pop();
      if (current) this.redoStack.push(current);

      const prev = JSON.parse(this.history[this.history.length - 1]);
      this.setLayout(prev);
    }
  }

  redo() {
    if (this.redoStack.length > 0) {
      const next = this.redoStack.pop();
      if (next) {
        this.history.push(next);
        this.setLayout(JSON.parse(next));
      }
    }
  }
}