import { Component, OnInit, signal } from '@angular/core';
import { BackendService } from './core/backend.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('client');

  constructor(
    private backendService: BackendService
  ) { }

  ngOnInit(): void {
    this.backendService.getWeatherForecast().then((forecast) => {
      console.log('Weather forecast:', forecast);
    }).catch((error) => {
      console.error('Error fetching weather forecast:', error);
    });
  }
}
