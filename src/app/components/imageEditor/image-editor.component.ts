import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import ImageEditor from 'tui-image-editor';
import 'tui-image-editor/dist/tui-image-editor.css';

@Component({
  selector: 'app-image-editor',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './image-editor.component.html',
  styleUrls: ['./image-editor.component.scss']
})
export class ImageEditorComponent implements OnInit, OnDestroy {
  @ViewChild('editorContainer') editorContainer!: ElementRef;
  private imageEditor: ImageEditor | null = null;
  // 预留AI图像URL变量，后续可从API获取
  private aiImageUrl: string = 'https://picsum.photos/800/600'; // 临时示例图片

  ngOnInit(): void {
    // 初始化编辑器配置
    const options = {
      includeUI: {
        loadImage: {
          path: this.aiImageUrl,
          name: 'Initial Image'
        },
        theme: {
          'menu.backgroundColor': '#ffffff',
          'common.backgroundColor': '#f5f5f5',
          'common.borderColor': '#e0e0e0'
        },
        menuBarPosition: 'top'
      },
      cssMaxWidth: 1200,
      cssMaxHeight: 800,
      usageStatistics: false
    };

    // 初始化图像编辑器
    setTimeout(() => {
      this.imageEditor = new ImageEditor(
        this.editorContainer.nativeElement,
        options
      );
    }, 0);
  }

  // 从AI获取新图像（预留方法）
  fetchImageFromAI(): void {
    // 这里将来会调用AI API获取图像
    // 示例：模拟从AI获取新图像
    const newImageUrl = `https://picsum.photos/800/600?random=${Math.random()}`;
    this.imageEditor?.loadImageFromURL(newImageUrl, 'AI Generated Image');
  }

  // 保存编辑后的图像
  saveImage(): void {
    if (this.imageEditor) {
      const dataUrl = this.imageEditor.toDataURL();
      const link = document.createElement('a');
      link.download = 'edited-image.png';
      link.href = dataUrl;
      link.click();
    }
  }

  // 重置编辑器
  resetEditor(): void {
    if (this.imageEditor) {
      this.imageEditor.loadImageFromURL(this.aiImageUrl, 'Initial Image');
    }
  }

  ngOnDestroy(): void {
    // 清理资源
    if (this.imageEditor) {
      this.imageEditor.destroy();
      this.imageEditor = null;
    }
  }
}
