import { UniversalToolDefinition } from '../../../../types';
import { toolConfig } from './tool.config';
import { toolMetadata } from './metadata';
import { ScientificCalculatorPage } from './page';
import { toolRegistry } from '../../../../registry/ToolRegistry';

export const scientificCalculatorDefinition: UniversalToolDefinition = {
  config: toolConfig,
  metadata: toolMetadata,
  page: ScientificCalculatorPage,
};

// Auto-register into Universal Tool Registry
toolRegistry.register(scientificCalculatorDefinition);

export default scientificCalculatorDefinition;
