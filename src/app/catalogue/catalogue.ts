import { Component, computed, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../product';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProductCard, CurrencyPipe],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class Catalogue {

  products = signal<Product[]>([
    { id: 1, name: 'Clavier', price: 250, inStock: true },
    { id: 2, name: 'Souris', price: 120, inStock: true }
  ]);

  cart = signal<Product[]>([]);

  cartCount = computed(() => this.cart().length);

  // montant total : somme des prix des produits du panier
  cartTotal = computed(() =>
    this.cart().reduce((total, p) => total + p.price, 0)
  );

  addToCart(product: Product) {
    this.cart.update(items => [...items, product]);
  }
}