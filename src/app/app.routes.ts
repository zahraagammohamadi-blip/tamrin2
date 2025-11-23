import { Routes } from '@angular/router';
import { PublicTemplate } from './+pages/+public/public-template/public-template';
import { PrivatePage } from './+pages/+private/private-page.html/private-page';
import { HomePage } from './+pages/+public/home-page/home-page';
import { AboutPage } from './+pages/+public/about-page/about-page';
import { ProductsPage } from './+pages/+public/products-page/products-page';
import { ContactPage } from './+pages/+public/contact-page/contact-page';
import { LoginPage } from './+pages/+public/login-page/login-page';
import { DashboardPage } from './+pages/+private/dashboard-page/dashboard-page';
import { UsersPage } from './+pages/+private/users-page/users-page';
import { OrdersPage } from './+pages/+private/orders-page/orders-page';

export const routes: Routes = [
     {path:'Public',component:PublicTemplate,children:[
        {path:'home',component:HomePage},
        {path:'login',component:LoginPage},
        {path:'contact',component:ContactPage},
        {path:'login',component:LoginPage},
        {path:'',redirectTo:'home',pathMatch:'prefix'},
        {path:'**',redirectTo:'home'}
     
      
  ]},
     {path:'Private',component:PrivatePage,children:[
     {path:'dashboard',component:DashboardPage},
     {path:'contact',component:ContactPage},
     {path:'users',component:UsersPage},
     {path:'orders',component:OrdersPage},
     {path:'contact',component:ContactPage},
     {path:'',redirectTo:'dashboard',pathMatch:'prefix'},
       
    
 ]},
     {path:'',redirectTo:'Public',pathMatch:'full'},
     {path:'**',redirectTo:'Public'}
];
