import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.css'
})
export class TabsComponent {
  @Output() tabChanged = new EventEmitter<string>();

  activeTab = 'general';
  tabs = [
    { id: 'all', label: 'All' },
    { id: 'recent', label: 'Recently Viewed' },
    { id: 'saved', label: 'Saved' }
  ];

  selectTab(tabId: string) {
    this.activeTab = tabId;
    this.tabChanged.emit(tabId);
  }
}
