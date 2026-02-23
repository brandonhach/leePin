import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Pin } from '../../models/pin.model';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-pin-detail',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './pin-detail.component.html',
  styleUrl: './pin-detail.component.css'
})
export class PinDetailComponent implements OnInit {
  pin: Pin | null = null;
  relatedPins: Pin[] = [];

  // Mock data - replace with actual data service
  private allPins: Pin[] = [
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

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.pin = this.allPins.find(p => p.id === id) || null;
      
      if (this.pin) {
        this.addToRecentlyViewed(this.pin);
        this.loadRelatedPins();
      }
    });
  }

  addToRecentlyViewed(pin: Pin) {
    // Get existing recently viewed pins from localStorage
    const saved = localStorage.getItem('recentlyViewedPins');
    let recentlyViewed: Pin[] = saved ? JSON.parse(saved) : [];
    
    // Remove if already exists to add it to the beginning
    recentlyViewed = recentlyViewed.filter(p => p.id !== pin.id);
    
    // Add the new pin to the beginning
    recentlyViewed.unshift({ ...pin });
    
    // Keep only the last 10 recently viewed pins
    recentlyViewed = recentlyViewed.slice(0, 10);
    
    // Save back to localStorage
    localStorage.setItem('recentlyViewedPins', JSON.stringify(recentlyViewed));
  }

  loadRelatedPins() {
    if (!this.pin) return;
    
    // Get related pins from the same category, excluding the current pin
    this.relatedPins = this.allPins
      .filter(p => p.category === this.pin!.category && p.id !== this.pin!.id)
      .slice(0, 4);
  }

  toggleSave() {
    if (this.pin) {
      this.pin.isSaved = !this.pin.isSaved;
    }
  }

  goBack() {
    this.router.navigate(['/listings']);
  }

  viewRelatedPin(pinId: string) {
    this.router.navigate(['/pin', pinId]);
  }

  contactSeller() {
    alert(`Contact ${this.pin?.seller} about ${this.pin?.title}`);
  }

  makeOffer() {
    alert(`Make an offer on ${this.pin?.title}`);
  }

  getBadgeClass(badgeType: string): string {
    switch (badgeType) {
      case 'trade':
        return 'badge-success';
      case 'verified':
        return 'badge-success';
      case 'hot':
        return 'bg-orange-500';
      case 'trusted':
        return 'badge-warning';
      case 'new-seller':
        return 'badge-neutral';
      default:
        return 'badge';
    }
  }
}
