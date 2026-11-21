import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {

  // INPUT : le parent envoie le produit à afficher
  product = input.required<Product>();

  // OUTPUT : la carte prévient le parent quand on clique
  addToCart = output<Product>();

  onAdd() {
    this.addToCart.emit(this.product());
  }
}