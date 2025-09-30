import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tool } from './../../model/tool.model';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
  imports: [MatIconModule]
})
export class ToolbarComponent {
  @Input() tools: Tool[] = [];
  @Input() selectedTool: Tool | null = null;
  @Output() toolSelected = new EventEmitter<Tool>();

  categories = [
    { id: 'transform', name: 'Transform', icon: 'transform' },
    { id: 'adjustments', name: 'Adjustments', icon: 'tune' },
    { id: 'add', name: 'Add', icon: 'add' }
  ];

  getToolsByCategory(category: string) {
    return this.tools.filter(tool => tool.category === category);
  }

  selectTool(tool: Tool) {
    this.toolSelected.emit(tool);
  }

  isToolSelected(tool: Tool): boolean {
    return this.selectedTool?.id === tool.id;
  }
}