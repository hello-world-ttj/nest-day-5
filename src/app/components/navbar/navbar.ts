import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { RouterLink } from "@angular/router";
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  isDarkMode = false;

  constructor(@Inject(DOCUMENT) private document: Document, private renderer: Renderer2) {}

  ngOnInit() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      this.renderer.setAttribute(this.document.documentElement, 'data-bs-theme', 'dark');
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      this.renderer.setAttribute(this.document.documentElement, 'data-bs-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      this.renderer.setAttribute(this.document.documentElement, 'data-bs-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }
}
