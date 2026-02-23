import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { ActivatedRoute, Router } from '@angular/router';

interface ListingForm {
  title: string;
  category: string;
  condition: string;
  price: number;
  description: string;
  images: string[];
  tradeAccepted: boolean;
  quantity: number;
}

@Component({
  selector: 'app-create-listing',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './create-listing.component.html',
  styleUrl: './create-listing.component.css'
})
export class CreateListingComponent implements OnInit {
  isEditMode = false;
  currentStep = 1;
  totalSteps = 3;

  form: ListingForm = {
    title: '',
    category: '',
    condition: '',
    price: 0,
    description: '',
    images: [],
    tradeAccepted: true,
    quantity: 1
  };

  categories = ['Disney', 'Universal', 'Trading', 'Other'];
  conditions = ['Mint', 'Near Mint', 'Excellent', 'Good', 'Fair', 'Poor'];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        // Load listing data
      }
    });
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  addImage(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.form.images.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(index: number) {
    this.form.images.splice(index, 1);
  }

  publishListing() {
    if (this.validateForm()) {
      console.log('Publishing listing:', this.form);
      this.router.navigate(['/my-listings']);
    }
  }

  saveDraft() {
    console.log('Saving draft:', this.form);
    this.router.navigate(['/my-listings']);
  }

  validateForm(): boolean {
    return !!(
      this.form.title &&
      this.form.category &&
      this.form.condition &&
      this.form.price > 0 &&
      this.form.description &&
      this.form.images.length > 0
    );
  }

  getStepProgress(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }
}
