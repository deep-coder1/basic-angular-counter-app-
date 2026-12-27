import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Counter: {{ count() }}</h1>
    <p>Double: {{ double() }}</p>
    
  `,
})
export class App {
  count = signal(0);
  double = computed(() => this.count() * 2);

}
