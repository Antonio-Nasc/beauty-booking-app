import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Input reutilizável com API simples para formulários de todo o produto.
 */
@Component({
  standalone: false,
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {
  @Input() id = '';
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type = 'text';
  @Input() value = '';
  @Input() required = false;
  @Output() valueChange = new EventEmitter<string>();

  onInput(value: string): void {
    this.valueChange.emit(value);
  }
}

