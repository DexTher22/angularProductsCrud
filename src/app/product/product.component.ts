import { Component, inject } from '@angular/core';
import { ProductService } from '../shared/product.service';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.component.css',
  templateUrl: './product.component.html',
})
export class ProductComponent {
  productService = inject(ProductService)

  ngOnInit() {
    this.getProducts()
  }
  getProducts() {
    this.productService.findAll().subscribe({
      next: (res: any) => {
        console.log(res)
      },
      error: (err) => {
        console.error(err)
      },
    })
  }
  createProducts() {
  }
}
