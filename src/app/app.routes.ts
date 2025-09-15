import { Routes } from '@angular/router';
import { FORMS_ROUTES } from './forms/forms.routes';

export const routes: Routes = [
  {
    path:'forms',
    children: FORMS_ROUTES,
  },
];
