import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: '',
        title: 'Todos los productos',
        loadComponent: () => import('./products/pages/main/product-page.component'),
    },
    {
        path: 'cesta',
        title: 'Cesta de la compra',
        loadComponent: () => import('./products/pages/cart-page/cart-page.component'),
    },

    {
        path: '**',
        redirectTo: '',
    },

];
