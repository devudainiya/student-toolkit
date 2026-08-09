import { toolRegistry } from '../../../core/ToolRegistry';
import { pdfUtilityHubConfig } from './config';
import { PdfUtilityHubComponent } from './Component';

toolRegistry.register(pdfUtilityHubConfig, PdfUtilityHubComponent);

export { pdfUtilityHubConfig, PdfUtilityHubComponent };
