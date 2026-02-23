import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { Router } from '@angular/router';

interface SettingsData {
  emailNotifications: boolean;
  offerNotifications: boolean;
  messageNotifications: boolean;
  newsletter: boolean;
  profileVisibility: boolean;
  showRating: boolean;
  language: string;
  theme: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent implements OnInit {
  currentTab = 'notifications';
  settings: SettingsData = {
    emailNotifications: true,
    offerNotifications: true,
    messageNotifications: true,
    newsletter: false,
    profileVisibility: true,
    showRating: true,
    language: 'en',
    theme: 'nord'
  };

  saveSuccess = false;
  saveError = false;

  languages = ['English', 'Spanish', 'French', 'German', 'Japanese'];
  themes = ['Light', 'Dark', 'Nord', 'Cyberpunk', 'Dracula'];

  constructor(private router: Router) {}

  ngOnInit() {
    // Load settings from local storage or API
    const saved = localStorage.getItem('userSettings');
    if (saved) {
      this.settings = JSON.parse(saved);
    }
  }

  saveSettings() {
    localStorage.setItem('userSettings', JSON.stringify(this.settings));
    this.saveSuccess = true;
    this.saveError = false;
    setTimeout(() => {
      this.saveSuccess = false;
    }, 3000);
  }

  resetPassword() {
    alert('Password reset email sent. Check your inbox.');
  }

  enableTwoFactor() {
    alert('Two-factor authentication setup. Scan the QR code with your authenticator app.');
  }

  blockUser() {
    alert('Enter username to block');
  }

  downloadData() {
    alert('Your data export will be downloaded shortly.');
  }

  deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      alert('Your account has been deleted.');
      this.router.navigate(['/']);
    }
  }

  changeTheme(theme: string) {
    this.settings.theme = theme.toLowerCase();
    document.documentElement.setAttribute('data-theme', this.settings.theme);
  }
}
