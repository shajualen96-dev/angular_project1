import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Carousel } from "./carousel/carousel";
import { Footer } from './footer/footer';
import { Course } from "./course/course";
import { Contact } from "./contact/contact";
import { Home } from './home/home';
import { RouterOutlet } from '@angular/router';
import { Products } from './products/products';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar, Footer, Course, Contact, Home,Products],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project1');
}
