import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '../../shared.module';
import { ModalComponent } from './modal.component';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedModule],
      declarations: [ModalComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: { title: 'Confirmar', message: 'Deseja continuar?' }
        },
        {
          provide: MatDialogRef,
          useValue: { close: jasmine.createSpy('close') }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
  });

  it('should close with confirmation', () => {
    const dialog = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<ModalComponent>>;
    component.close(true);
    expect(dialog.close).toHaveBeenCalledWith(true);
  });
});
