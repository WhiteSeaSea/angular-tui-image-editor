
// properties-panel.component.ts
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import  ImageEditor from 'tui-image-editor';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-properties-panel',
  templateUrl: './properties-panel.component.html',
  styleUrls: ['./properties-panel.component.scss'],
  imports: [MatIconModule]
})
export class PropertiesPanelComponent implements OnChanges {
  @Input() editor!: ImageEditor;
  
  propertiesForm: FormGroup;
  
  // Color options with Creaition theme
  colors = [
    '#667eea', '#764ba2', '#f093fb', '#f5576c', 
    '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
    '#ffecd2', '#fcb69f', '#a8edea', '#fed6e3'
  ];

  shapes = [
    { value: 'rect', label: 'Rectangle', icon: 'crop_square' },
    { value: 'circle', label: 'Circle', icon: 'lens' },
    { value: 'triangle', label: 'Triangle', icon: 'change_history' }
  ];

  brushes = [
    { size: 5, label: 'Small' },
    { size: 12, label: 'Medium' },
    { size: 20, label: 'Large' }
  ];

  constructor(private fb: FormBuilder) {
    this.propertiesForm = this.createPropertiesForm();
    this.setupFormListeners();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editor'] && this.editor) {
      this.initializeEditorListeners();
    }
  }

  private createPropertiesForm(): FormGroup {
    return this.fb.group({
      strokeColor: ['#667eea'],
      fillColor: ['#764ba2'],
      strokeWidth: [2],
      fontSize: [24],
      fontFamily: ['Arial'],
      textColor: ['#2c3e50'],
      shapeType: ['rect'],
      brushSize: [12],
      opacity: [100]
    });
  }

  private setupFormListeners(): void {
    // Color changes
    // this.propertiesForm.get('strokeColor')?.valueChanges.subscribe(color => {
    //   this.editor?.setBrush({ color });
    // });

    // this.propertiesForm.get('fillColor')?.valueChanges.subscribe(color => {
    //   this.editor?.changeShape({ fill: color });
    // });

    // Brush size changes
    // this.propertiesForm.get('brushSize')?.valueChanges.subscribe(size => {
    //   this.editor?.setBrush({ width: size });
    // });

    // Text properties
    // this.propertiesForm.get('fontSize')?.valueChanges.subscribe(size => {
    //   this.editor?.changeTextStyle({ fontSize: size });
    // });

    // this.propertiesForm.get('textColor')?.valueChanges.subscribe(color => {
    //   this.editor?.changeTextStyle({ fill: color });
    // });

    // Shape type
    // this.propertiesForm.get('shapeType')?.valueChanges.subscribe(shape => {
    //   this.editor?.changeShape({ type: shape });
    // });
  }

  private initializeEditorListeners(): void {
    // Listen to editor events to update form
  }

  // Quick actions
  setDrawingMode(): void {
    this.editor?.startDrawingMode('FREE_DRAWING');
  }

  setTextMode(): void {
    this.editor?.startDrawingMode('TEXT');
  }

  setShapeMode(): void {
    this.editor?.startDrawingMode('SHAPE');
  }
}