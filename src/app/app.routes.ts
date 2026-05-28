import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { Dashboard} from './pages/dashboard/dashboard';
import { Scanner } from './pages/scanner/scanner';
import { Minerals } from './pages/minerals/minerals';
import { History } from './pages/history/history';
import { ModelInfo } from './pages/model-info/model-info';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'scanner',
        component: Scanner
      },
      {
        path: 'minerals',
        component: Minerals
      },
      {
        path: 'history',
        component: History
      },
      {
        path: 'model-info',
        component: ModelInfo
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];