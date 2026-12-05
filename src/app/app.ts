import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

type FilterStatus = 'active' | 'completed' | 'all';

interface Task {
  id?: number;
  message: string;
  status: 'active' | 'completed';
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signals');
  public tasks = signal<Task[]>([
    {
      id: 1,
      message: 'do homework',
      status: 'active',
    },
    {
      id: 2,
      message: 'play tf2',
      status: 'completed',
    },
  ]);
  public filter = signal<FilterStatus>('all');
  public searchTerm = signal<string>('');

  public filteredTasks = computed(() => {
    this.tasks().filter((task) => {
      return task.status === this.filter() && task.status.includes(this.searchTerm());
    });
  });
}
