import { toolRegistry } from '../../../core/ToolRegistry';
import { flashcardMakerConfig } from './config';
import { FlashcardMakerComponent } from './Component';

toolRegistry.register(flashcardMakerConfig, FlashcardMakerComponent);

export { flashcardMakerConfig, FlashcardMakerComponent };
