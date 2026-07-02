import { Component, OnInit } from '@angular/core';
import { HeaderSignal } from '../../_signal/header';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  constructor(
    private headerSignal: HeaderSignal
  ) { }

  ngOnInit(): void {
    this.headerSignal.setHeaderData('Dashboard');
  }

}
