import { toolRegistry } from '../../../core/ToolRegistry';
import { aiEssayOutlinerConfig } from './config';
import { AiEssayOutlinerComponent } from './Component';

toolRegistry.register(aiEssayOutlinerConfig, AiEssayOutlinerComponent);

export { aiEssayOutlinerConfig, AiEssayOutlinerComponent };
