import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { SearchFilterComponent, FilterOptions } from '../../components/search-filter/search-filter.component';
import { TabsComponent } from '../../components/tabs/tabs.component';
import { ListingsCountComponent } from '../../components/listings-count/listings-count.component';
import { PinCardComponent } from '../../components/pin-card/pin-card.component';
import { LoadingSpinnerComponent } from '../../components/loading-spinner/loading-spinner.component';
import { Pin, Badge } from '../../models/pin.model';

@Component({
  selector: 'app-listings',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    SearchFilterComponent,
    TabsComponent,
    ListingsCountComponent,
    PinCardComponent,
    LoadingSpinnerComponent
  ],
  templateUrl: './listings.component.html',
  styleUrl: './listings.component.css'
})
export class ListingsComponent implements OnInit {
  pins: Pin[] = [];
  filteredPins: Pin[] = [];
  recentlyViewed: Pin[] = [];
  isLoading = true;
  currentTab = 'general';
  listingsCount = 182;

  ngOnInit() {
    this.initializePins();
    this.loadRecentlyViewed();
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }

  loadRecentlyViewed() {
    const saved = localStorage.getItem('recentlyViewedPins');
    if (saved) {
      this.recentlyViewed = JSON.parse(saved);
    } else {
      // Initialize with 2 sample recently viewed pins if none exist
      this.recentlyViewed = [
        this.pins.find(p => p.id === '5') || this.pins[0],
        this.pins.find(p => p.id === '3') || this.pins[1]
      ].filter(p => p) as Pin[];
    }
  }

  initializePins() {
    this.pins = [
      {
        id: '1',
        title: 'Cinderella Castle Pin',
        category: 'Disney',
        condition: 'Mint',
        seller: '@disneycollector',
        price: 24.99,
        imageUrl: 'https://media.wdwnt.com/2022/04/cinderella-castle-pin-3-scaled.jpg',
        badges: [
          { type: 'trade', label: 'Trade-in OK', icon: 'fas fa-exchange' }
        ],
        isSaved: false
      },
      {
        id: '2',
        title: 'Minion Trading Pin',
        category: 'Universal',
        condition: 'Near Mint',
        seller: '@universalfan',
        price: 18.50,
        imageUrl: 'https://i.ebayimg.com/images/g/~IEAAOSw9x1kv0~3/s-l1200.jpg',
        badges: [
          { type: 'trade', label: 'Trade-in OK', icon: 'fas fa-exchange' },
          { type: 'hot', label: 'Hot', icon: 'fas fa-fire' }
        ],
        isSaved: false
      },
      {
        id: '3',
        title: 'Ariel Collection Set',
        category: 'Disney',
        condition: 'Excellent',
        seller: '@pintrader',
        price: 45.00,
        imageUrl: 'https://www.magicalearscollectibles.com/assets/images/bh036.jpg',
        badges: [
          { type: 'trusted', label: 'Trusted', icon: 'fas fa-star' }
        ],
        isSaved: false
      },
      {
        id: '4',
        title: 'E.T. Phone Home Pin',
        category: 'Universal',
        condition: 'Good',
        seller: '@retropin',
        price: 32.00,
        imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvjryjtU0_zCYAnyYpxbvPy8l3MfbiNV5jEQ&s',
        badges: [
          { type: 'trade', label: 'Trade-in OK', icon: 'fas fa-exchange' },
          { type: 'new-seller', label: 'New Seller', icon: 'fas fa-user-plus' }
        ],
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
        badges: [
          { type: 'hot', label: 'Hot', icon: 'fas fa-fire' }
        ],
        isSaved: true
      },
      {
        id: '6',
        title: 'Harry Potter House Pin',
        category: 'Universal',
        condition: 'Near Mint',
        seller: '@potter_pins',
        price: 22.75,
        imageUrl: 'https://sw6.elbenwald.de/media/60/8e/8a/1644244423/E1007088_1.jpg',
        badges: [
          { type: 'trusted', label: 'Trusted', icon: 'fas fa-star' }
        ],
        isSaved: false
      }
    ];

    this.filteredPins = this.pins;
  }

  onFilterChanged(filters: FilterOptions) {
    this.filteredPins = this.pins.filter(pin => {
      const matchesSearch = pin.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                           pin.seller.toLowerCase().includes(filters.searchTerm.toLowerCase());
      const matchesCategory = !filters.category || filters.category === 'All Listings' || pin.category === filters.category;
      const matchesType = !filters.type || true; // Type filter can be implemented based on your business logic
      const matchesPrice = !filters.priceRange || this.checkPriceRange(pin.price, filters.priceRange);
      const matchesBump = !filters.isBumped || pin.badges.some(b => b.type === 'hot');

      return matchesSearch && matchesCategory && matchesType && matchesPrice && matchesBump;
    });
  }

  checkPriceRange(price: number, range: string): boolean {
    switch (range) {
      case 'Under $10':
        return price < 10;
      case '$10 - $25':
        return price >= 10 && price <= 25;
      case '$25 - $50':
        return price > 25 && price <= 50;
      case '$50 - $100':
        return price > 50 && price <= 100;
      case 'Over $100':
        return price > 100;
      default:
        return true;
    }
  }

  onTabChanged(tabId: string) {
    this.currentTab = tabId;
    // Implement tab-specific filtering logic here
    if (tabId === 'saved') {
      this.filteredPins = this.pins.filter(pin => pin.isSaved);
      this.listingsCount = this.filteredPins.length;
    } else if (tabId === 'recent') {
      this.filteredPins = this.recentlyViewed;
      this.listingsCount = this.filteredPins.length;
    } else {
      this.filteredPins = this.pins;
      this.listingsCount = this.filteredPins.length;
    }
  }

  onPinSaved(pin: Pin) {
    console.log('Pin saved/unsaved:', pin);
    // Implement save logic here
  }

  onPinViewed(pin: Pin) {
    console.log('View pin details:', pin);
    // Navigate to pin details page
  }
}
