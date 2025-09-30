import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ImageEditorComponent} from './components/imageEditor/image-editor.component.js'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ImageEditorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('angularEditor');
}
