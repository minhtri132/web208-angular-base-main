import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-edit-page',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-page.html',
  styleUrl: './edit-page.css',
  standalone: true
})
export class EditPage {
  editForm: FormGroup;
  API = 'http://localhost:3000/products'
  id!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {
    this.editForm = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      author: ['', Validators.required],
      views: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.http.get(`${this.API}/${this.id}`).subscribe({
      next: (data: any) => this.editForm.patchValue(data),
    });
  }

  onSubmit() {
    if(this.editForm.valid){
      this.http.put(`${this.API}/${this.id}`, this.editForm.value).subscribe({
        next: () => {
          alert('Cập nhật thành công sản phẩm!');
          this.router.navigate(['/products']);
        },
      });
    }
  }
}
