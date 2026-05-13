import { Component, inject } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly authService = inject(AuthService);
  private readonly themeService = inject(ThemeService);

  protected readonly user$ = this.authService.currentUser$;
  protected readonly darkMode$ = this.themeService.isDarkMode$;

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
