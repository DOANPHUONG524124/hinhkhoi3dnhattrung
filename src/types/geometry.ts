export type ShapeType =
  | 'triangle'             // Hình tam giác
  | 'trapezoid'            // Hình thang
  | 'circle'               // Đường tròn & Hình tròn
  | 'cube'                 // Hình lập phương
  | 'cuboid'               // Hình hộp chữ nhật
  | 'cylinder'             // Hình trụ
  | 'cone'                 // Hình nón
  | 'sphere'               // Hình cầu
  | 'triangular-prism'     // Hình lăng trụ tam giác
  | 'square-pyramid';      // Hình chóp tứ giác đều

export type ShapeCategory = '2d' | '3d';

export type AppMode =
  | 'observe'       // 1. Quan sát hình khối
  | 'structure'     // 2. Nhận biết Mặt - Cạnh - Đỉnh
  | 'dimensions'    // 3. Khám phá kích thước
  | 'formulas'      // 4. Khám phá công thức
  | 'challenge';    // 5. Thử thách Toán học

export interface ShapeDimensions {
  // For Cube: edge length (a)
  edge?: number;
  // For Cuboid: length (a), width (b), height (h)
  length?: number;
  width?: number;
  height?: number;
  // For Cylinder / Cone / Sphere / Circle: radius (r)
  radius?: number;
  // For Triangular Prism / Square Pyramid: baseEdge (a)
  baseEdge?: number;
  baseHeight?: number;
  // For 2D Triangle: base (a), height (h)
  base?: number;
  // For 2D Trapezoid: bottomBase (a - đáy lớn), topBase (b - đáy nhỏ), height (h)
  bottomBase?: number;
  topBase?: number;
}

export interface CalcMetric {
  label: string;
  formula: string;
  steps: string;
  value: number;
  unit: string;
}

export interface ShapeCalculations {
  diameter?: CalcMetric;
  perimeterBottom?: CalcMetric;
  areaBottom?: CalcMetric;
  areaAround?: CalcMetric;
  areaTotal?: CalcMetric;
  areaMain?: CalcMetric;
  volume?: CalcMetric;
  extraNotes?: string[];
}

export interface ShapeStructureItem {
  id: string;
  name: string;
  type: 'face' | 'edge' | 'vertex';
  description: string;
  coordinates?: [number, number, number];
  color?: string;
  hidden?: boolean;
}

export interface ShapeMetadata {
  id: ShapeType;
  category: ShapeCategory;
  name: string;
  englishName: string;
  gradeLevel: string;
  realWorldExamples: string[];
  description: string;
  color: string;
  gradient: string;
  facesCount: number;
  edgesCount: number;
  verticesCount: number;
  facesDescription: string;
  edgesDescription: string;
  verticesDescription: string;
  defaultDimensions: ShapeDimensions;
  minDimensions: ShapeDimensions;
  maxDimensions: ShapeDimensions;
}

export interface QuizQuestion {
  id: string;
  shapeType: ShapeType;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  hint: string;
  difficulty: 'easy' | 'medium' | 'hard';
}
