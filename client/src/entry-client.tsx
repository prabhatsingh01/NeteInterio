import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, matchRoutes, RouterProvider } from 'react-router';
import { routes } from './routes';
import './styles/index.css';

// Load the current page's code before hydrating, so the prerendered HTML is never replaced by a blank.
await Promise.all((matchRoutes(routes, location) ?? []).map(async ({ route }) => {
  if (typeof route.lazy !== 'function') return;
  Object.assign(route, await route.lazy(), { lazy: undefined });
}));

const root = document.getElementById('root')!;
const app = <StrictMode><RouterProvider router={createBrowserRouter(routes)} /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
