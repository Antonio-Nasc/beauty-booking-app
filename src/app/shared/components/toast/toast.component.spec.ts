import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBarRef, MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { SharedModule } from '../../shared.module';
import { ToastComponent } from './toast.component';

describe('ToastComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedModule],
      declarations: [ToastComponent],
      providers: [
        {
          provide: MAT_SNACK_BAR_DATA,
          useValue: { message: 'Tudo certo', type: 'success' }
        },
        {
          provide: MatSnackBarRef,
          useValue: { dismiss: jasmine.createSpy('dismiss') }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
  });

  it('should dismiss toast', () => {
    const ref = TestBed.inject(MatSnackBarRef) as jasmine.SpyObj<MatSnackBarRef<ToastComponent>>;
    component.dismiss();
    expect(ref.dismiss).toHaveBeenCalled();
  });
});
