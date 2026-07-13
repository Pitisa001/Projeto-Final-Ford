import { Routes } from '@angular/router';
import { MenuComponent } from './components/menu/menu';
import { LoginComponent } from './components/login/login';
import { CartComponent } from './components/cart/cart';
import { HistoricoComponent } from './components/historico/historico';
import { StatusPedidoComponent } from './components/status-pedido/status-pedido';
import { authGuard } from './guards/auth-guard';
import { DashboardComponent } from './components/dashboard/dashboard';


export const routes: Routes = [
    { path: '', redirectTo: 'menu', pathMatch: 'full' },

    { path: 'menu', component: MenuComponent },
    { path: 'login', component: LoginComponent },
    { path: 'carrinho', component: CartComponent },

    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
    { path: 'historico', component: HistoricoComponent, canActivate: [authGuard] },
    { path: 'status', component: StatusPedidoComponent, canActivate: [authGuard] },
];