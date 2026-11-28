
import { Injectable, signal } from '@angular/core';
import { Product } from './product';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class Cart {

  private items = signal<CartItem[]>([]);

  cartItems = this.items.asReadonly();

  // Ajouter un produit au panier
  addToCart(product: Product) {

    this.items.update(items => {

      const existing = items.find(p => p.id === product.id);

      if (existing) {
        return items.map(p =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }

      return [...items, {
        ...product,
        quantity: 1
      }];
    });
  }

  // Vider le panier
  clearCart() {
    this.items.set([]);
  }
}
