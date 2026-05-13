import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { ToastData } from '../../models/notification.model';

/**
 * Toast customizado para feedback visual de operações CRUD.
 */
@Component({
  standalone: false,
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss'
})
export class ToastComponent {
  constructor(
    @Inject(MAT_SNACK_BAR_DATA) readonly data: ToastData,
    private readonly snackRef: MatSnackBarRef<ToastComponent>
  ) {}

  dismiss(): void {
    this.snackRef.dismiss();
  }
}

