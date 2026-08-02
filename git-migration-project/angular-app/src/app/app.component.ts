import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  text: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'NSP Task Manager';
  newTaskText = '';
  tasks: Task[] = [];

  get totalCount(): number {
    return this.tasks.length;
  }

  get doneCount(): number {
    return this.tasks.filter(t => t.done).length;
  }

  addTask(): void {
    const text = this.newTaskText.trim();
    if (!text) return;

    this.tasks.push({
      id: Date.now(),
      text,
      done: false
    });

    this.newTaskText = '';
  }

  toggleTask(task: Task): void {
    task.done = !task.done;
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  onEnter(event: KeyboardEvent): void {
    if (event.key === 'Enter') this.addTask();
  }
}
