import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listings-count',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listings-count.component.html',
  styleUrl: './listings-count.component.css'
})
export class ListingsCountComponent {
  @Input() count = 182;
}
