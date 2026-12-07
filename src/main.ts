import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SentshoHome } from './app/sentsho-home/sentsho-home';

bootstrapApplication(SentshoHome, {
  providers: [provideZonelessChangeDetection()],
}).catch(error => console.error(error));
