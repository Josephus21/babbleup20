import { Component, OnInit } from '@angular/core';
import { HeaderSignal } from '../../_signal/header';

@Component({
  selector: 'app-fleetmanagement',
  standalone: false,
  templateUrl: './fleetmanagement.html',
  styleUrl: './fleetmanagement.css'
})
export class Fleetmanagement implements OnInit {

  constructor(
    private headerSignal: HeaderSignal
  ){}

  ngOnInit(): void {
    this.headerSignal.setHeaderData('Fleet Management');
  }

}
