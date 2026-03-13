import { Routes } from '@angular/router';
import { Course } from './course/course';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { concat } from 'rxjs';
import { Products } from './products/products';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'course', component: Course},
    {path: 'contact', component: Contact},
    {path: 'products', component: Products}
];
