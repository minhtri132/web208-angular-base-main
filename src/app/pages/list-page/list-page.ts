import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-page',
  imports: [RouterModule],
  templateUrl: './list-page.html',
  styleUrl: './list-page.css',
  standalone: true
})
export class ListPage implements OnInit {
  products: any[] = [];
  API = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<any[]>(this.API).subscribe({
      next: (data) => this.products = data,
    });
  }

  onDelete(id: number){
    if(confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')){
      this.http.delete(`${this.API}/${id}`).subscribe({
        next: () => this.loadData(),
      });
    }
  }
}
