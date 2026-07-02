import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ResourcetypeSignal {

  resourcetypesUpdated = signal(false);

  triggerUpdate() {
    this.resourcetypesUpdated.set(true);
    // Reset to false if needed
    setTimeout(() => this.resourcetypesUpdated.set(false), 0);
  }
}