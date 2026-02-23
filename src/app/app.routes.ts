import { Routes } from '@angular/router';
import { ListingsComponent } from './pages/listings/listings.component';
import { PinDetailComponent } from './pages/pin-detail/pin-detail.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { MyListingsComponent } from './pages/my-listings/my-listings.component';
import { CreateListingComponent } from './pages/create-listing/create-listing.component';
import { LandingComponent } from './pages/landing/landing.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'home', component: LandingComponent },
  { path: 'listings', component: ListingsComponent },
  { path: 'pin/:id', component: PinDetailComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'my-listings', component: MyListingsComponent },
  { path: 'create-listing', component: CreateListingComponent },
  { path: 'create-listing/:id', component: CreateListingComponent },
  { path: 'settings', component: SettingsComponent }
];
