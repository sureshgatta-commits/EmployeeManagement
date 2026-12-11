import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TrackingComponent } from './tracking/tracking.component';
import { ShippingComponent } from './shipping/shipping.component';
import { LoginComponent } from './login/login.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [

{path: '', redirectTo: 'login', pathMatch: 'full'},

{path: 'home',component :HomeComponent},
{path: 'tracking',component : TrackingComponent},
{path: 'shipping',component : ShippingComponent},
{path: 'login',component : LoginComponent},

// Wildcard route
  { path: '**', component: NotFoundComponent }

];
