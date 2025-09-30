import { Component, signal } from '@angular/core';
import {ImageEditorComponent} from './components/imageEditor/image-editor.component.js'
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ImageEditorComponent, MatToolbarModule],
  // templateUrl: './app.html',
  template: `
    <app-image-editor></app-image-editor>
  `,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-editor');
}
