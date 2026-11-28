
import { Injectable, computed, inject } from '@angular/core';
import { Cart } from './cart';

@Injectable({
  providedIn: 'root'
})
export class Panier {

  private cart = inject(Cart);

  // Récupérer les produits du panier
  cartItems = this.cart.cartItems;

  // Computed 1 : nombre total de produits
  totalItems = computed(() =>
    this.cartItems().reduce(
      (total, p) => total + p.quantity, 0
    )
  );

  // Computed 2 : montant total du panier
  totalPrice = computed(() =>
    this.cartItems().reduce(
      (total, p) => total + p.price * p.quantity, 0
    )
  );

  // Vider le panier
  clearCart() {
    this.cart.clearCart();
  }
}
