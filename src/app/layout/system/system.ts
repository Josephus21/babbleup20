import { Component } from '@angular/core';

@Component({
  selector: 'app-system',
  standalone: false,
  templateUrl: './system.html',
  styleUrl: './system.css'
})
export class System {

  toggleSidebarSize(): void {
    document.body.setAttribute('data-sidebar-size','collapsed');
  }

}
