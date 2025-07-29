import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-appointment-list',
  standalone: false,
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList {
  newAppointementTitle: string = '';
  newAppointementDate: Date = new Date();
  appointments: Appointment[] = [];

  ngOnInit() {
    let savedAppointments = localStorage.getItem("appointments")
    this.appointments = savedAppointments ? JSON.parse(savedAppointments) : []
  }

  addAppointment() {
    if (this.newAppointementTitle.trim().length && this.newAppointementDate) {
      let newAppointement: Appointment = {
        id: Date.now(),
        title: this.newAppointementTitle,
        date: this.newAppointementDate,
      };

      this.appointments.push(newAppointement);
      this.newAppointementTitle = '';
      this.newAppointementDate = new Date();
      localStorage.setItem('appointments', JSON.stringify(this.appointments));
    }
  }
  deleteAppointment(index: number) {
    this.appointments.splice(index, 1);
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }
}
