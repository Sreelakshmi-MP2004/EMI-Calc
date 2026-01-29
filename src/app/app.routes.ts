import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { LandingPage } from './pages/landing-page/landing-page';
import { EmiCalc } from './pages/emi-calc/emi-calc';

export const routes: Routes = [
    {
        path: '', component: LandingPage
    },
    {
        path: 'login', component: Login
    },
    {
        path: 'register', component: Register
    },
    {
        path: 'emi-calc', component: EmiCalc
    }
];
