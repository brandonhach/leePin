import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  features = [
    {
      icon: 'fas fa-search',
      title: 'Browse Pins',
      description: 'Explore thousands of unique and rare pins from collectors worldwide'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Trade & Collect',
      description: 'Trade pins with other enthusiasts or buy directly from sellers'
    },
    {
      icon: 'fas fa-shield',
      title: 'Verified Sellers',
      description: 'All sellers are verified to ensure safe and secure transactions'
    },
    {
      icon: 'fas fa-star',
      title: 'Community Ratings',
      description: 'Rate sellers and buyers to maintain a trustworthy marketplace'
    }
  ];

  categories = [
    { name: 'Disney', icon: 'fas fa-crown', count: 245 },
    { name: 'Universal', icon: 'fas fa-film', count: 182 },
    { name: 'Trading', icon: 'fas fa-exchange', count: 156 },
    { name: 'Limited Edition', icon: 'fas fa-gem', count: 98 }
  ];

  testimonials = [
    {
      name: 'Sarah M.',
      role: 'Collector',
      message: 'LeePinSwap has been a game changer for my collection! Easy to find and trade pins.',
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      name: 'Mike T.',
      role: 'Seller',
      message: 'Great platform to connect with buyers. Very transparent and reliable community.',
      avatar: 'https://i.pravatar.cc/150?img=2'
    },
    {
      name: 'Jessica L.',
      role: 'Trader',
      message: 'Love the trading feature! Found all the pins I was looking for.',
      avatar: 'https://i.pravatar.cc/150?img=3'
    }
  ];

  stats = [
    { label: 'Active Listings', value: '5,234' },
    { label: 'Registered Users', value: '12,456' },
    { label: 'Completed Trades', value: '48,923' },
    { label: 'Average Rating', value: '4.8★' }
  ];

  constructor(private router: Router) {}

  explorePins() {
    this.router.navigate(['/listings']);
  }

  createListing() {
    this.router.navigate(['/create-listing']);
  }

  viewCategory(category: string) {
    this.router.navigate(['/listings'], { queryParams: { category } });
  }
}
