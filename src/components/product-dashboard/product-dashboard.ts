import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from '../product-list/product-list';

@Component({
  selector: 'app-product-dashboard',
  standalone: true,
  imports: [CommonModule, ProductList],
  templateUrl: './product-dashboard.html',
})
export class ProductDashboard {
  // REMOVE @Input and @Output - this is root component
  // Add your products array and logic here

  products = [
    {
      id: 1,
      name: 'Laptop',
      category: 'Electronics',
      price: 999,
      inStock: true,
    },
    { id: 2, name: 'Chair', category: 'Furniture', price: 199, inStock: true },
    {
      id: 3,
      name: 'Coffee Mug',
      category: 'Kitchen',
      price: 15,
      inStock: false,
    },
    {
      id: 4,
      name: 'Headphones',
      category: 'Electronics',
      price: 299,
      inStock: true,
    },
  ];
}
