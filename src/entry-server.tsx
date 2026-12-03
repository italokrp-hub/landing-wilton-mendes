import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './AppRoutes';
import { PropertiesProvider } from './context/PropertiesContext';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <PropertiesProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </PropertiesProvider>
    </StrictMode>
  );
}
