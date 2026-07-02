import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ActionSignal {

  actionsUpdated = signal(false);

  triggerUpdate() {
    this.actionsUpdated.set(true);
    // Reset to false if needed
    setTimeout(() => this.actionsUpdated.set(false), 0);
  }

}
