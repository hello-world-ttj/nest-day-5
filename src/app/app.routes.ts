import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ContactUs } from './pages/contact-us/contact-us';
import { Items } from './pages/items/items';

export const routes: Routes = [
    {
        path: "", component: Home
    },
    {
        path: "products", component: Products
    },
    {
        path: "items", component: Items
    },
    {
        path: "contact-us", component: ContactUs
    }
];
