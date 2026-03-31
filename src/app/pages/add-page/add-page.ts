import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-page',
  imports: [ReactiveFormsModule],
  templateUrl: './add-page.html',
  styleUrl: './add-page.css',
  standalone: true
})
export class AddPage {
  addForm: FormGroup;
  API = 'http://localhost:3000/products';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.addForm = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      author: ['', Validators.required],
      views: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
    });
  }

  onSubmit() {
    console.log(this.addForm.value);

    this.http.post(this.API, this.addForm.value).subscribe({
      next: () => {
        alert('Thêm thành công sản phẩm!');
        this.router.navigate(['/products']);
      },
      error: () => alert('Lỗi ời'),
    });
  }
}

