import { Component, computed, effect, signal } from '@angular/core';
import { TaskList } from './task-list/task-list';
import { TaskFilter } from './task-filter/task-filter';
import { TaskStats } from './task-stats/task-stats';

export type FilterStatus = 'active' | 'completed' | 'all';

// [
//   {
//     id: crypto.randomUUID(),
//     message: 'do homework',
//     status: 'active',
//   },
//   {
//     id: crypto.randomUUID(),
//     message: 'play tf2',
//     status: 'completed',
//   },
// ]
export interface Task {
  id: string;
  message: string;
  status: 'active' | 'completed';
}

@Component({
  selector: 'app-root',
  imports: [TaskList, TaskFilter, TaskStats],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signals');

  //data
  public tasks = signal<Task[]>(JSON.parse(localStorage.getItem('tasks') ?? '[]') as Task[]);
  public filter = signal<FilterStatus>('all');
  public searchTerm = signal<string>('');

  //filtration
  public filteredTasks = computed<Task[] | undefined>(() => {
    return this.tasks().filter((task) => {
      if (this.filter() === 'all' && task.message.includes(this.searchTerm())) {
        return task;
      } else if (this.filter() === task.status && task.message.includes(this.searchTerm())) {
        return task;
      }
      return undefined;
    });
  });

  //stats
  public completedCount = computed<number>(() => {
    let totalCount = 0;
    this.tasks().forEach((task) => {
      if (task.status === 'completed') {
        totalCount++;
      }
    });
    return totalCount;
  });
  public activeCount = computed<number>(() => {
    let totalCount = 0;
    this.tasks().forEach((task) => {
      if (task.status === 'active') {
        totalCount++;
      }
    });
    return totalCount;
  });
  public completionPercentage = computed(() => {
    const total = this.tasks().length;
    if (total === 0) return 0;

    return Math.round((this.completedCount() / total) * 100);
  });

  constructor() {
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.tasks()));
      console.log(this.tasks());
    });
  }

  //methods

  onTaskComplete(id: string) {
    this.tasks.update((tasks) => {
      return tasks.map((task) => {
        if (task.id === id) {
          task.status = 'completed';
        }
        return task;
      });
    });
  }
  onFilterChange(filterName: string) {}

  onTaskCreate(message: string): void {
    this.tasks.update((tasks) => {
      return [{ id: crypto.randomUUID(), message, status: 'active' }, ...tasks];
    });
    console.log(this.tasks());
  }

  onTaskDelete(id: string) {
    this.tasks.update((tasks) => {
      return tasks.filter((task) => {
        return task.id !== id;
      });
    });
  }
}
