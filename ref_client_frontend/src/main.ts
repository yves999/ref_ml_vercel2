import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';


console.log ("environment.production_main: " + environment.production);

console.log ("environment.development_main: " + environment.development);

if (environment.production) {
  enableProdMode();
}

// if (environment.qualification) {
//   enableProdMode();
// }

if (environment.development) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
