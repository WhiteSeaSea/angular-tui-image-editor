// 更严格的工具ID类型
export type ToolId = 
  | 'crop' 
  | 'rotate' 
  | 'filter' 
  | 'brightness' 
  | 'text' 
  | 'draw' 
  | string; // 或者去掉 string 保持严格类型

// 工具类别类型
export type ToolCategory = 'transform' | 'adjustments' | 'add';

// Material Icon 名称类型（根据实际使用的图标库）
export type MaterialIcon = 
  | 'crop' 
  | 'rotate_right' 
  | 'filter' 
  | 'wb_sunny' 
  | 'text_fields' 
  | 'edit' 
  | string;

// 工具接口
export interface Tool {
  id: ToolId;
  name: string;
  icon: MaterialIcon;
  category: ToolCategory;
  disabled?: boolean;        // 可选：是否禁用
  description?: string;      // 可选：工具描述
  shortcut?: string;        // 可选：快捷键
}