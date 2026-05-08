import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../../components/card/card';
import { productsData } from '../../data';

@Component({
  selector: 'app-products',
  imports: [CommonModule, Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data = productsData;
}
