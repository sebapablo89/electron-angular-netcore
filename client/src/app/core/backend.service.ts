import { Injectable } from '@angular/core';

export interface WeatherForecast {
  date: string;
  temperatureC: number;
  summary: string | null;
  temperatureF: number;
}

const SERVER_BASE_URL = 'http://127.0.0.1:5010/api';

@Injectable({
  providedIn: 'root',
})
export class BackendService {
  async waitForServer(): Promise<void> {
    if (typeof window !== 'undefined' && window.api) {
      await window.api.waitForServer();
    }
  }

  async getWeatherForecast(): Promise<WeatherForecast[]> {
    await this.waitForServer();

    const response = await fetch(`${SERVER_BASE_URL}/weatherforecast`);

    if (!response.ok) {
      throw new Error(`Unable to load weather forecast: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<WeatherForecast[]>;
  }
}
