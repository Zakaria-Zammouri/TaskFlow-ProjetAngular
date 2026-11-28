
import { Component, input, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../product';
import { Cart } from '../cart';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {

  // Recevoir le produit du catalogue
  product = input.required<Product>();

  // Injection du service Cart
  private cart = inject(Cart);

  // Ajouter le produit au panier
  onAdd() {
    this.cart.addToCart(this.product());
  }
}
