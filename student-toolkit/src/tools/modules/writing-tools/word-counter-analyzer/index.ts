import { toolRegistry } from '../../../core/ToolRegistry';
import { wordCounterConfig } from './config';
import { WordCounterComponent } from './Component';

toolRegistry.register(wordCounterConfig, WordCounterComponent);

export { wordCounterConfig, WordCounterComponent };
