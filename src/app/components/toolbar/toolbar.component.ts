// toolbar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import  ImageEditor  from 'tui-image-editor';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
  imports: [MatIconModule]
})
export class ToolbarComponent {
  @Input() editor!: ImageEditor;
  @Output() loadImage = new EventEmitter<File>();
  @Output() undo = new EventEmitter<void>();
  @Output() redo = new EventEmitter<void>();
  @Output() clear = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  // Toolbar actions
  actions = [
    { 
      icon: 'file_upload', 
      label: 'Load Image', 
      action: 'load', 
      color: 'primary',
      variant: 'raised'
    },
    { 
      icon: 'undo', 
      label: 'Undo', 
      action: 'undo', 
      color: 'accent',
      variant: 'icon'
    },
    { 
      icon: 'redo', 
      label: 'Redo', 
      action: 'redo', 
      color: 'accent',
      variant: 'icon'
    },
    { 
      icon: 'crop', 
      label: 'Crop', 
      action: 'startCropping', 
      color: 'warn',
      variant: 'stroked'
    },
    { 
      icon: 'rotate_left', 
      label: 'Rotate Left', 
      action: 'rotate', 
      color: 'primary',
      variant: 'stroked'
    },
    { 
      icon: 'rotate_right', 
      label: 'Rotate Right', 
      action: 'rotate', 
      color: 'primary',
      variant: 'stroked'
    },
    { 
      icon: 'flip', 
      label: 'Flip', 
      action: 'flip', 
      color: 'primary',
      variant: 'stroked'
    },
    { 
      icon: 'clear', 
      label: 'Clear', 
      action: 'clear', 
      color: 'warn',
      variant: 'stroked'
    },
    { 
      icon: 'refresh', 
      label: 'Reset', 
      action: 'reset', 
      color: 'warn',
      variant: 'stroked'
    },
    { 
      icon: 'download', 
      label: 'Download', 
      action: 'download', 
      color: 'primary',
      variant: 'raised'
    }
  ];

  onAction(action: string, data?: any): void {
    switch (action) {
      case 'load':
        this.triggerFileInput();
        break;
      case 'undo':
        this.undo.emit();
        break;
      case 'redo':
        this.redo.emit();
        break;
      case 'rotate':
        this.editor?.rotate(data);
        break;
      case 'flip':
        this.editor?.flipX();
        break;
      case 'clear':
        this.clear.emit();
        break;
      case 'reset':
        this.reset.emit();
        break;
      case 'download':
        this.downloadImage();
        break;
    }
  }

  private triggerFileInput(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        this.loadImage.emit(file);
      }
    };
    input.click();
  }

  private downloadImage(): void {
    if (this.editor) {
      const dataURL = this.editor.toDataURL();
      const link = document.createElement('a');
      link.download = 'edited-image.png';
      link.href = dataURL;
      link.click();
    }
  }
}