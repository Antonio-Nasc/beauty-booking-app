import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged, map } from 'rxjs';
import { ThemeMode } from '../models/theme.model';

const STORAGE_KEY = 'beauty-booking-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly themeSubject = new BehaviorSubject<ThemeMode>(this.loadTheme());

  readonly theme$ = this.themeSubject.asObservable();
  readonly isDarkMode$ = this.theme$.pipe(map((theme) => theme === 'dark'), distinctUntilChanged());

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    this.applyTheme(this.themeSubject.value);
    this.theme$.subscribe((theme) => this.applyTheme(theme));
  }

  toggleTheme(): void {
    this.setTheme(this.themeSubject.value === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: ThemeMode): void {
    this.themeSubject.next(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  private loadTheme(): ThemeMode {
    const storedTheme = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return storedTheme;
    }

    return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light';
  }

  private applyTheme(theme: ThemeMode): void {
    this.document.body.classList.toggle('dark-theme', theme === 'dark');
    this.document.documentElement.style.colorScheme = theme;
  }
}
