import { Component, input, output } from '@angular/core';
import { FilterStatus } from '../app';

@Component({
  selector: 'app-task-filter',
  imports: [],
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.css',
})
export class TaskFilter {
  public filterChange = output<FilterStatus>();
  public searchChange = output<string>();

  onFilterChange(filter: string) {
    if (filter) {
      this.filterChange.emit(filter.trim() as FilterStatus);
    }
  }

  onSearchChange(query: string) {
    this.searchChange.emit(query.trim());
  }
}
