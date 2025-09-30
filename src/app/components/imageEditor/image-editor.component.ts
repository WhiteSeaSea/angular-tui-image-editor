// image-editor.component.ts
import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import ImageEditor from 'tui-image-editor';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-image-editor',
  templateUrl: './image-editor.component.html',
  styleUrls: ['./image-editor.component.scss'],
  imports: [MatIconModule]
})
export class ImageEditorComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('editorContainer') editorContainer!: ElementRef;
  
  private imageEditor!: ImageEditor;
  private destroy$ = new Subject<void>();
  
  // Editor configuration
  editorConfig = {
    includeUI: {
      loadImage: {
        path: '/img/rabbit.png',
        name: 'SampleImage'
      },
      theme: {
        'menu.backgroundColor': '#f8f9fa',
        'common.backgroundColor': '#ffffff'
      },
      menu: ['crop', 'flip', 'rotate', 'draw', 'shape', 'text', 'filter'],
      initMenu: 'filter',
      uiSize: {
        width: '100%',
        height: '700px'
      },
      menuBarPosition: 'bottom'
    },
    cssMaxWidth: 700,
    cssMaxHeight: 500,
    selectionStyle: {
      cornerSize: 20,
      rotatingPointOffset: 70
    }
  };

  constructor() { }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initializeEditor();
  }

  private initializeEditor(): void {
    this.imageEditor = new ImageEditor(this.editorContainer.nativeElement, {
      ...this.editorConfig
    });
  }

  // Public methods to control the editor
  public loadImage(file: File): void {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        this.imageEditor.loadImageFromURL(event.target.result as string, 'Loaded Image');
      }
    };
    reader.readAsDataURL(file);
  }

  public getImage(): string {
    return this.imageEditor.toDataURL();
  }

  public undo(): void {
    this.imageEditor.undo();
  }

  public redo(): void {
    this.imageEditor.redo();
  }

  public clear(): void {
    this.imageEditor.clearObjects();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.imageEditor) {
      this.imageEditor.destroy();
    }
  }
}