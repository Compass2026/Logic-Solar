// Build-time only: scripts/prerender-pages.js loads this to render a page's
// markup on the server. It is not part of the browser bundle.
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { MainRoutes } from './App';

export const renderRoute = (route: string) =>
  renderToStaticMarkup(
    <StaticRouter location={route}>
      <MainRoutes />
    </StaticRouter>,
  );
