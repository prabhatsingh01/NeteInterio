import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routes } from './routes';
import { allPaths, headTags } from './lib/seo';
import { site } from './data/site';

export { allPaths, headTags };
export const siteUrl = site.url;

export async function render(path: string) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`${site.url}${path}`));
  if (context instanceof Response) throw new Error(`Unexpected redirect while rendering ${path}`);
  return renderToString(<StrictMode><StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} /></StrictMode>);
}
