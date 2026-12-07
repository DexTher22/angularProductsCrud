import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../shared/product.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product',
  styleUrl: './product.component.css',
  templateUrl: './product.component.html',
})
export class ProductComponent {
  productService = inject(ProductService)
  productList = signal<any[]>([])
  isModalShown = false
  isAddMode = true

  builder = inject(FormBuilder)
  productForm = this.builder.group({
    id: [''],
    name: [''],
    description: [''],
    price: [''],
    unit: [''],
  })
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
    const newProduct = {
      name: this.productForm.value.name,
      description : this.productForm.value.description,
      price : this.productForm.value.price,
      unit : this.productForm.value.unit
      }
      this.productService.create(newProduct).subscribe({
        next: (res) => {
          console.log(res)
          this.getProducts()
          this.closeModal()
          this.productForm.reset
        },
        error: (err) => {
          console.error(err)
        }
      })

    }
  

  startAddProduct() {
    this.isModalShown = true
  }
  closeModal() {
    this.isModalShown = false
  }
  save() {
    this.createProducts()
  }

}
