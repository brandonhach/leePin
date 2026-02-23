import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Notification {
  id: string;
  type: 'offer' | 'sale' | 'message' | 'rating';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  icon: string;
}

interface Message {
  id: string;
  sender: string;
  avatar: string;
  preview: string;
  timestamp: string;
  read: boolean;
  icon: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  userMenuOpen = false;
  notificationsOpen = false;
  messagesOpen = false;
  notificationCount = 2;
  messageCount = 3;

  notifications: Notification[] = [
    {
      id: '1',
      type: 'offer',
      title: 'New Offer Received',
      description: 'Someone offered $20 for your Cinderella Castle Pin',
      timestamp: '2 hours ago',
      read: false,
      icon: 'fas fa-tag'
    },
    {
      id: '2',
      type: 'sale',
      title: 'Pin Sold!',
      description: 'Your Haunted Mansion Pin has been sold',
      timestamp: '5 hours ago',
      read: false,
      icon: 'fas fa-check-circle'
    },
    {
      id: '3',
      type: 'rating',
      title: 'New Review',
      description: 'disneyfan left you a 5-star review',
      timestamp: '1 day ago',
      read: true,
      icon: 'fas fa-star'
    }
  ];

  messages: Message[] = [
    {
      id: '1',
      sender: '@universalfan',
      avatar: 'https://i.pravatar.cc/150?img=5',
      preview: 'Is this pin still available?',
      timestamp: '10 min ago',
      read: false,
      icon: 'fas fa-circle'
    },
    {
      id: '2',
      sender: '@pintrader',
      avatar: 'https://i.pravatar.cc/150?img=6',
      preview: 'Would you consider a trade?',
      timestamp: '1 hour ago',
      read: false,
      icon: 'fas fa-circle'
    },
    {
      id: '3',
      sender: '@collector123',
      avatar: 'https://i.pravatar.cc/150?img=7',
      preview: 'Thanks for the great service!',
      timestamp: '3 hours ago',
      read: true,
      icon: 'fas fa-circle'
    }
  ];

  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/']);
  }

  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
    this.notificationsOpen = false;
    this.messagesOpen = false;
  }

  toggleNotifications() {
    this.notificationsOpen = !this.notificationsOpen;
    this.userMenuOpen = false;
    this.messagesOpen = false;
  }

  toggleMessages() {
    this.messagesOpen = !this.messagesOpen;
    this.userMenuOpen = false;
    this.notificationsOpen = false;
  }

  closeMenus() {
    this.userMenuOpen = false;
    this.notificationsOpen = false;
    this.messagesOpen = false;
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
    this.closeMenus();
  }

  openCreateListing() {
    this.router.navigate(['/create-listing']);
    this.closeMenus();
  }

  markNotificationAsRead(notification: Notification) {
    notification.read = true;
  }

  deleteNotification(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.notificationCount = Math.max(0, this.notificationCount - 1);
  }

  markMessageAsRead(message: Message) {
    message.read = true;
  }

  getUnreadNotifications() {
    return this.notifications.filter(n => !n.read).length;
  }

  getUnreadMessages() {
    return this.messages.filter(m => !m.read).length;
  }
}
