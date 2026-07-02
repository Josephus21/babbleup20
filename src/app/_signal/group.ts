import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GroupSignal {

  groupsUpdated = signal(false);

  triggerUpdate() {
    this.groupsUpdated.set(true);
    // Reset to false if needed
    setTimeout(() => this.groupsUpdated.set(false), 0);
  }
  
}
