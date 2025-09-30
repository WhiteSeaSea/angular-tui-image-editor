// 定义工具类型
export type ToolCategory = 'transform' | 'adjustments' | 'add';

export interface Tool {
  id: string;
  name: string;
  icon: string;
  category: ToolCategory;
}