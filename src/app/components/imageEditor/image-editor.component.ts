import { Component } from '@angular/core';
import { Tool } from './../../model/tool.model';

import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-image-editor',
  templateUrl: './image-editor.component.html',
  styleUrls: ['./image-editor.component.scss'],
  imports: [MatIconModule]
})
export class ImageEditorComponent {
  selectedTool: Tool | null = null;
  canvasImage: string | null = null;
  
  // Mock tools data
  tools = [
    { id: 'crop', name: 'Crop', icon: 'crop', category: 'transform' },
    { id: 'rotate', name: 'Rotate', icon: 'rotate_right', category: 'transform' },
    { id: 'filter', name: 'Filters', icon: 'filter', category: 'adjustments' },
    { id: 'brightness', name: 'Brightness', icon: 'wb_sunny', category: 'adjustments' },
    { id: 'text', name: 'Text', icon: 'text_fields', category: 'add' },
    { id: 'draw', name: 'Draw', icon: 'edit', category: 'add' }
  ];

  onToolSelected(tool: Tool) {
    this.selectedTool = tool;
  }

  onImageUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.canvasImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onPropertiesChange(properties: any) {
    console.log('Properties changed:', properties);
    // Handle property changes for the selected tool
  }
}