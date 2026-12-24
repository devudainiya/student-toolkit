import type { ComponentType } from 'react';
import {
  Activity,
  AlignLeft,
  BookOpen,
  Braces,
  Brain,
  Calculator,
  Calendar,
  CheckSquare,
  Clock,
  Code,
  Code2,
  Combine,
  CopyX,
  Crop,
  FileCode,
  FileImage,
  FileMinus,
  FileText,
  FileType,
  Folder,
  GraduationCap,
  Hash,
  HelpCircle,
  Image,
  Info,
  Layers,
  List,
  Lock,
  Maximize2,
  Microscope,
  Minimize2,
  PenTool,
  Percent,
  Receipt,
  RefreshCw,
  RotateCw,
  Scissors,
  Shuffle,
  Space,
  Sparkles,
  Stamp,
  Stethoscope,
  Timer,
  Type,
  Unlock,
  Wand2,
  Wrench,
} from 'lucide-react';

/**
 * The only icons the site can show by name (tools and categories refer to icons by name, like iconName: 'Calculator').
 * Importing icons one by one keeps the download small. Importing the whole library would add about 600 KB.
 * When you give a new tool an iconName, add that icon to the imports and to this list.
 */
type IconComponent = ComponentType<{ className?: string }>;

export const LucideIcons: Record<string, IconComponent> = {
  Activity, AlignLeft, BookOpen, Braces, Brain, Calculator, Calendar, CheckSquare, Clock, Code, Code2, Combine, CopyX, Crop, FileCode, FileImage, FileMinus, FileText, FileType, Folder, GraduationCap, Hash, HelpCircle, Image, Info, Layers, List, Lock, Maximize2, Microscope, Minimize2, PenTool, Percent, Receipt, RefreshCw, RotateCw, Scissors, Shuffle, Space, Sparkles, Stamp, Stethoscope, Timer, Type, Unlock, Wand2, Wrench,
};

export const getIcon = (name?: string, fallback: IconComponent = Wrench): IconComponent => (name && LucideIcons[name]) || fallback;
