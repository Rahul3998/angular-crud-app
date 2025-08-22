
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Angular CRUD Starter</h1>
    <ul>
      <li *ngFor="let product of products">{{ product }}</li>
    </ul>
    <input [(ngModel)]="newProduct" placeholder="New Product">
    <button (click)="addProduct()">Add</button>
  `
})
export class AppComponent {
  products = ['Laptop', 'Phone'];
  newProduct = '';

  addProduct() {
    if (this.newProduct) {
      this.products.push(this.newProduct);
      this.newProduct = '';
    }
  }
}
