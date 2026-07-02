import { Component, OnInit } from '@angular/core';
import { Signal } from '@angular/core';
import { HeaderSignal } from '../../../_signal/header';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {

  name:any = '';
  team:any = '';
  headerData: Signal<{ headerName: string; } | null>;
  isSidebarCollapsed = false;

  visibleAddVehicle:boolean = false;
  visibleAddDriver:boolean = false;

  constructor(
    private headerSignal: HeaderSignal
  ) { 
    this.headerData = this.headerSignal.getHeaderData();
  }

  toggleSidebarSize(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
    document.body.setAttribute('data-sidebar-size',this.isSidebarCollapsed ? 'collapsed' : 'default');
  }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.name = localStorage.getItem('name');
      this.team = localStorage.getItem('team');
    }
    const currentSize = document.body.getAttribute('data-sidebar-size');
    this.isSidebarCollapsed = currentSize === 'collapsed';
  }
}
