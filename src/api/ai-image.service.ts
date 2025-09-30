import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, finalize, mergeMap, retryWhen, tap, throwError, timer } from "rxjs";

export const AIModelOption = [
    {
        name: 'Stable Diffuson',
        model: 'stable-diffusion',
        suggest: true,
        endPoint: 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0',
        responseType: 'base64',
        limitPerMounth: 1000,
        key: '',
    },
    {
        name: 'Qwen Image',
        model: 'Qwen-Image-Edit',
        suggest: false,
        endPoint: 'https://api-inference.huggingface.co/models/Qwen/Qwen-Image-Edit',
        responseType: 'base64',
        limitPerMounth: 1000,
        key: '',
    },
]

export type AIModel = 'stable-diffusion' | 'Qwen-Image-Edit';


export interface AiImageRequest {
    prompt: string;
    model: AIModel;
    isImage?: boolean;
    quality?: 'standard' | 'high';
    steps?: number;
    seed?: number;
}

export interface AiImageResponse {
    imageUrl: string;
    requestId: string;
    modelUsed: string;
    generationTime: number;
    seed: number;
}

export interface ApiQuota {
    remaining: number;
    total: number;
    resetAt: Date;
  }

export interface GenerationStatus {
    isLoading: boolean;
    progress: number;
    error: string | null;
    quota: ApiQuota | null;
  }

@Injectable({ providedIn: 'root' }) 
export class AIImageService {
    private apiBaseUrl = '';
    private apiKey = ''; // 在实际应用中使用环境变量,

    // 状态管理
    private generationStatus = new BehaviorSubject<GenerationStatus>({
        isLoading: false,
        progress: 0,
        error: null,
        quota: null
    });
    
    // 暴露状态为只读Observable
    public status$ = this.generationStatus.asObservable();

    constructor(private http: HttpClient) { }

    setApiByModel(model: string) {
        const option = AIModelOption.find( op => op.model === model)!
        this.apiBaseUrl = option.endPoint;
        this.apiKey = option.key;        
    }

    generateImage(request: AiImageRequest) {
        // 更新状态为加载中
        this.updateStatus({
            isLoading: true,
            progress: 0,
            error: null,
            quota: this.generationStatus.value.quota
        });

        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
          });  

        // 构建请求参数
        const body = {
            prompt: request.prompt,
            model: request.model,
            isImage: request.isImage,
            quality: request.quality || 'standard',
            steps: request.steps || 30,
            seed: request.seed
        };
    
        return this.http.post<AiImageResponse>(`${this.apiBaseUrl}/images/generate`, body, { headers }).pipe(
        // 处理响应头中的配额信息
        tap(response => {
          // 从响应头获取配额信息（实际应用中根据API返回格式调整）
          // 这里是模拟实现
            return response;
        }),
        // 处理错误
        catchError(error => {
          let errorMessage = 'Failed to generate image';
          
          if (error.status === 429) {
            // 处理限流
            const retryAfter = error.headers.get('Retry-After') || 60;
            errorMessage = `Rate limited. Please try again in ${retryAfter} seconds.`;
          } else if (error.status === 403) {
            // 处理配额耗尽
            errorMessage = 'API quota exceeded. Please check your plan.';
          } else if (error.error?.message) {
            errorMessage = error.error.message;
          }
          
          return throwError(() => new Error(errorMessage));
        }),
        // 完成后清理
        finalize(() => {
          const current = this.generationStatus.value;
          this.updateStatus({
            ...current,
            isLoading: false,
            progress: current.error ? 0 : 100
          });
        })
      );
    }

    private updateStatus(status: Partial<GenerationStatus>): void {
        this.generationStatus.next({
          ...this.generationStatus.value,
          ...status
        });
    }

    clearError(): void {
        this.updateStatus({ error: null });
    }
}
