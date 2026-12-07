import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../shared/product.service';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.component.css',
  templateUrl: './product.component.html',
})
export class ProductComponent {
  productService = inject(ProductService)
  productList = signal<any[]>([])
  isModalShown = false

  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.productService.findAll().subscribe({
      next: (res: any) => {
        console.log(res)
        this.productList.set(res.data)
      },
      error: (err) => {
        console.error(err)
      },
    })
  }

  createProducts() {
  }


}
