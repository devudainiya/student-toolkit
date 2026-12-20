import React from 'react';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { RegisteredTool } from '../tools';

export interface ToolLayoutProps {
  /** Kept so existing tool files compile unchanged; the page itself reads the tool from the URL. */
  tool?: RegisteredTool;
  children: React.ReactNode;
}

/**
 * Wrapper used by individual tool files.
 *
 * It used to be a whole page (header, footer, breadcrumbs, title card, sidebar). Because every tool is
 * already shown inside <ToolDetailPage> (which sits inside the site-wide <DefaultLayout>), that made the
 * header, breadcrumbs, title and footer appear TWICE on 41 tools. Now the page chrome lives in exactly one
 * place (ToolDetailPage) and this wrapper only draws the tool's own workspace.
 */
export const ToolLayout: React.FC<ToolLayoutProps> = ({ children }) => <ErrorBoundary>{children}</ErrorBoundary>;
