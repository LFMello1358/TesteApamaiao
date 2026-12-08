import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RegulamentoComponent } from './pages/regulamento/regulamento.component';

export const routes: Routes = [
    
    { path: 'home', component: HomeComponent },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    // Página única da categoria (abas ?aba=tabela|jogos|mata-mata|artilharia|times) e página de cada time
    { path: 'categoria-a', data: { serie: 'A' }, loadComponent: () => import('./pages/categoria/categoria.component').then(m => m.CategoriaComponent) },
    { path: 'categoria-b', data: { serie: 'B' }, loadComponent: () => import('./pages/categoria/categoria.component').then(m => m.CategoriaComponent) },
    { path: 'categoria-a/times/:time', data: { serie: 'A' }, loadComponent: () => import('./pages/categoria/time/time.component').then(m => m.TimeComponent) },
    { path: 'categoria-b/times/:time', data: { serie: 'B' }, loadComponent: () => import('./pages/categoria/time/time.component').then(m => m.TimeComponent) },
    // Aba Scout (carregada só quando acessada)
    { path: 'categoria-a/scout', data: { serie: 'A' }, loadComponent: () => import('./pages/scout/scout.component').then(m => m.ScoutComponent) },
    { path: 'categoria-b/scout', data: { serie: 'B' }, loadComponent: () => import('./pages/scout/scout.component').then(m => m.ScoutComponent) },
    { path: 'regulamento', component: RegulamentoComponent },
    { path: 'patrocinadores', loadComponent: () => import('./pages/patrocinadores/patrocinadores.component').then(m => m.PatrocinadoresComponent) },
    // Lista oficial de aprovados (convocados) de 2027 — /convocados-2027?cat=A|B
    { path: 'convocados-2027', loadComponent: () => import('./pages/convocados/convocados.component').then(m => m.ConvocadosComponent) },
    // Notícias do mata-mata (/noticias e /noticias/:id); o antigo /blog leva para lá
    { path: 'noticias', loadComponent: () => import('./pages/noticias/noticias.component').then(m => m.NoticiasComponent) },
    { path: 'noticias/:id', loadComponent: () => import('./pages/noticias/noticias.component').then(m => m.NoticiasComponent) },
    // Comunicados da diretoria (histórico e comunicado completo)
    { path: 'comunicados', loadComponent: () => import('./pages/comunicados/comunicados.component').then(m => m.ComunicadosComponent) },
    { path: 'comunicados/:id', loadComponent: () => import('./pages/comunicados/comunicados.component').then(m => m.ComunicadosComponent) },
    { path: 'blog', redirectTo: '/noticias', pathMatch: 'full' },
];
