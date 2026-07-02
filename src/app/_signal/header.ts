import { Injectable, Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HeaderSignal {

  private headerData = signal<{ 
    headerName: string; 
  } | null>(null);

  setHeaderData(headerName: string) {
    this.headerData.set({ headerName });
  }

  getHeaderData(): Signal<{ headerName: string; } | null> {
    return this.headerData;
  }
  
}
