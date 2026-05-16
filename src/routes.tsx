import LandingPage from './pages/LandingPage';
import PrototypePage from './pages/PrototypePage';
import ProfilesPage from './pages/ProfilesPage';
import type { ReactNode } from 'react';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
  public?: boolean;
}

export const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <LandingPage />,
    public: true,
    visible: true,
  },
  {
    name: 'Prototype',
    path: '/prototype',
    element: <PrototypePage />,
    public: true,
    visible: true,
  },
  {
    name: 'Profiles',
    path: '/profiles',
    element: <ProfilesPage />,
    public: true,
    visible: true,
  },
];
