import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterOptions {
  searchTerm: string;
  category: string;
  type: string;
  priceRange: string;
  isBumped?: boolean;
}

@Component({
  selector: 'app-search-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.css'
})
export class SearchFilterComponent {
  @Output() filterChanged = new EventEmitter<FilterOptions>();

  filters: FilterOptions = {
    searchTerm: '',
    category: '',
    type: '',
    priceRange: '',
    isBumped: false
  };

  categoryDropdownOpen = false;
  typeDropdownOpen = false;
  priceDropdownOpen = false;

  categories = ['All Listings', 'Disney', 'Universal', 'Trading'];
  types = ['Buy', 'Sell', 'Trade'];
  priceRanges = ['Under $10', '$10 - $25', '$25 - $50', '$50 - $100', 'Over $100'];

  onFilterChange() {
    this.filterChanged.emit(this.filters);
  }

  selectCategory(category: string) {
    this.filters.category = category;
    this.categoryDropdownOpen = false;
    this.onFilterChange();
  }

  selectType(type: string) {
    this.filters.type = type;
    this.typeDropdownOpen = false;
    this.onFilterChange();
  }

  selectPriceRange(range: string) {
    this.filters.priceRange = range;
    this.priceDropdownOpen = false;
    this.onFilterChange();
  }

  toggleBump() {
    this.filters.isBumped = !this.filters.isBumped;
    this.onFilterChange();
  }
}
