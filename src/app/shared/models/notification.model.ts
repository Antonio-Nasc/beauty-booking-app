export type ToastType = 'success' | 'warning' | 'error' | 'info';

export interface ToastData {
  message: string;
  type: ToastType;
  title?: string;
}

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  tone?: ToastType;
}
