import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Carousel } from './carousel/carousel';
import { Accordian } from './accordian/accordian';
import { Grid } from './grid/grid';
import { Form } from './form/form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Carousel,Accordian,Grid,Form],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo');
}
