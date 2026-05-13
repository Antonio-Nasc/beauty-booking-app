import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialogData } from '../../models/notification.model';

/**
 * Modal de confirmação usado para cancelar/confirmar ações críticas de agendamento.
 */
@Component({
  standalone: false,
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) readonly data: ConfirmDialogData,
    private readonly dialogRef: MatDialogRef<ModalComponent>
  ) {}

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}

