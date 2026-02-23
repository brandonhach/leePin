import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Pin } from '../../models/pin.model';

@Component({
  selector: 'app-pin-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pin-card.component.html',
  styleUrl: './pin-card.component.css'
})
export class PinCardComponent {
  @Input() pin!: Pin;
  @Output() save = new EventEmitter<Pin>();
  @Output() view = new EventEmitter<Pin>();

  constructor(private router: Router) {}

  toggleSave(event: Event) {
    event.stopPropagation();
    this.pin.isSaved = !this.pin.isSaved;
    this.save.emit(this.pin);
  }

  viewPin() {
    this.router.navigate(['/pin', this.pin.id]);
    this.view.emit(this.pin);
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
