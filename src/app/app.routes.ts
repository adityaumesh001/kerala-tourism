import { Routes } from '@angular/router';
import { Carousel } from './carousel/carousel';
import { Grid } from './grid/grid';
import { Form } from './form/form';


export const routes: Routes = [
    {
        path:'',component:Carousel
    },
    {
        path:'about',component:Grid
    },
    {
        path:'contact',component:Form
    }
];
