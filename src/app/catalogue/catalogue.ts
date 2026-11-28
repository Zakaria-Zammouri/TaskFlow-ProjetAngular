
import { Component, signal, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../product';
import { CurrencyPipe } from '@angular/common';
import { Panier } from '../panier';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProductCard, CurrencyPipe],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class Catalogue {

  // Liste des produits du catalogue
  products = signal<Product[]>([
    { id: 1, name: 'Clavier', price: 250, inStock: true },
    { id: 2, name: 'Souris', price: 120, inStock: true }
  ]);

  // Injection du service Panier
  panier = inject(Panier);
}
