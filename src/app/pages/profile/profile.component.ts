import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { Router } from '@angular/router';

interface UserProfile {
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  joinDate: string;
  rating: number;
  reviews: number;
  listings: number;
  followers: number;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user: UserProfile = {
    name: 'John Collector',
    username: '@disneycollector',
    email: 'john@example.com',
    avatar: 'https://media.licdn.com/dms/image/v2/D4E03AQFAfDCFW9DVYA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1723082083633?e=2147483647&v=beta&t=sGPTJw05SLVMW_hnTWrJ0RJToxwVNEDf9HQZK9z5twg',
    bio: 'Disney pin collector and trader for over 10 years. Always looking for rare and vintage pins!',
    location: 'Orlando, Florida',
    joinDate: 'January 2014',
    rating: 4.9,
    reviews: 342,
    listings: 45,
    followers: 1245
  };

  editMode = false;
  editedUser: UserProfile = { ...this.user };

  constructor(private router: Router) {}

  ngOnInit() {
    // Load user profile data
  }

  toggleEditMode() {
    if (this.editMode) {
      this.user = { ...this.editedUser };
    } else {
      this.editedUser = { ...this.user };
    }
    this.editMode = !this.editMode;
  }

  saveProfile() {
    this.user = { ...this.editedUser };
    this.editMode = false;
  }

  goToListings() {
    this.router.navigate(['/my-listings']);
  }
}
