import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Counter: {{ count() }}</h1>
    <p>Double: {{ double() }}</p>
    <button (click)="change(-1)" [disabled]="count() === 0">Subtract</button>
    <button (click)="change(1)">Add</button>
    <button (click)="count.set(0)">Reset</button>
  `,
})
export class App {
  count = signal(0);
  double = computed(() => this.count() * 2);

  change(step: number) {
    this.count.update(n => n + step);
  }
}
