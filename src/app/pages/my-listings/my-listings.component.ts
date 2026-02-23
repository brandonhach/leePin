import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { Pin } from '../../models/pin.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-listings',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './my-listings.component.html',
  styleUrl: './my-listings.component.css'
})
export class MyListingsComponent implements OnInit {
  listings: Pin[] = [];
  activeStatus = 'all';

  statuses = [
    { id: 'all', label: 'All Listings' },
    { id: 'active', label: 'Active' },
    { id: 'sold', label: 'Sold' },
    { id: 'pending', label: 'Pending' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadListings();
  }

  loadListings() {
    this.listings = [
      {
        id: '1',
        title: 'Cinderella Castle Pin',
        category: 'Disney',
        condition: 'Mint',
        seller: '@disneycollector',
        price: 24.99,
        imageUrl: 'https://media.wdwnt.com/2022/04/cinderella-castle-pin-3-scaled.jpg',
        badges: [{ type: 'trade', label: 'Trade-in OK', icon: 'fas fa-exchange' }],
        isSaved: false
      },
      {
        id: '5',
        title: 'Haunted Mansion Pin',
        category: 'Disney',
        condition: 'Mint',
        seller: '@haunted_collector',
        price: 28.99,
        imageUrl: 'https://www.yourwdwstore.net/assets/images/1/100000/00000/1000/600/wdpn3173-1.jpg',
        badges: [{ type: 'hot', label: 'Hot', icon: 'fas fa-fire' }],
        isSaved: false
      }
    ];
  }

  getFilteredListings() {
    if (this.activeStatus === 'all') return this.listings;
    // Filter logic based on status
    return this.listings;
  }

  editListing(listingId: string) {
    this.router.navigate(['/create-listing', listingId]);
  }

  deleteListing(listingId: string) {
    this.listings = this.listings.filter(l => l.id !== listingId);
  }

  createNewListing() {
    this.router.navigate(['/create-listing']);
  }
}
