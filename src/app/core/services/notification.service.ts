import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { map, Observable } from 'rxjs';
import { ConfirmDialogData, ToastData, ToastType } from '../../shared/models/notification.model';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { ToastComponent } from '../../shared/components/toast/toast.component';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  constructor(
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar
  ) {}

  toast(message: string, type: ToastType = 'info', title?: string): void {
    this.snackBar.openFromComponent(ToastComponent, {
      data: { message, type, title } satisfies ToastData,
      duration: 3500,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: [`toast-${type}`]
    });
  }

  confirm(data: ConfirmDialogData): Observable<boolean> {
    return this.dialog.open(ModalComponent, {
      width: '440px',
      disableClose: true,
      data
    }).afterClosed().pipe(map((result) => result === true));
  }
}
