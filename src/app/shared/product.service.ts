import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ProductService {
    http = inject(HttpClient)

    url = 'http://localhost:8000/api/products'

    findAll() { 
        return this.http.get(this.url)
    }

    create(product: any) {
        return this.http.post(this.url, product)
    }
}
