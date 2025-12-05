import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
  DragDropModule,
} from '@angular/cdk/drag-drop';
import { Task } from '../../models/task.model';

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

const STORAGE_KEY = 'jiraBoardData';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './board.html',
  styleUrls: ['./board.css'],
})
export class BoardComponent implements OnInit {
  columns: Column[] = [
    { id: 'todo', title: 'To Do', tasks: [] },
    { id: 'inProgress', title: 'In Progress', tasks: [] },
    { id: 'needReview', title: 'Need Review', tasks: [] },
    { id: 'completed', title: 'Completed', tasks: [] },
  ];

  showModal = false;
  selectedColumnId: string | null = null;

  newTask: Task = { id: '', title: '', description: '' };
  formError = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      this.columns = JSON.parse(saved);
    }
  }

  openAddTaskModal(columnId: string) {
    this.selectedColumnId = columnId;
    this.newTask = { id: '', title: '', description: '' };
    this.formError = '';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  addTask() {
    if (!this.newTask.id || !this.newTask.title || !this.selectedColumnId) {
      this.formError = 'Task ID and Title are required.';
      return;
    }

    const column = this.columns.find((c) => c.id === this.selectedColumnId);
    if (!column) return;

    column.tasks.push({ ...this.newTask });

    this.saveToStorage();
    this.closeModal();
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
    this.saveToStorage();
  }

  private saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.columns));
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }
}
