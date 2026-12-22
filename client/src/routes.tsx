import type { RouteObject } from 'react-router';
import { Layout } from './components/Layout';

const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default });

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', handle: { overImage: true }, lazy: page(() => import('./pages/Home')) },
      { path: '/about', lazy: page(() => import('./pages/About')) },
      { path: '/services', lazy: page(() => import('./pages/Services')) },
      { path: '/services/:slug', lazy: page(() => import('./pages/ServiceDetail')) },
      { path: '/process', lazy: page(() => import('./pages/Process')) },
      { path: '/projects', lazy: page(() => import('./pages/Projects')) },
      { path: '/projects/:slug', handle: { overImage: true }, lazy: page(() => import('./pages/ProjectDetail')) },
      { path: '/contact', lazy: page(() => import('./pages/Contact')) },
      { path: '/privacy-policy', lazy: page(() => import('./pages/Privacy')) },
      { path: '*', lazy: page(() => import('./pages/NotFound')) },
    ],
  },
];
