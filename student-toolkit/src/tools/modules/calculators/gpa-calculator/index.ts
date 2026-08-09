import { toolRegistry } from '../../../core/ToolRegistry';
import { gpaCalculatorConfig } from './config';
import { GpaCalculatorComponent } from './Component';

toolRegistry.register(gpaCalculatorConfig, GpaCalculatorComponent);

export { gpaCalculatorConfig, GpaCalculatorComponent };
