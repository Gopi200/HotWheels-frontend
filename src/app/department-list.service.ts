import { Injectable } from '@angular/core';
import { DepartmentListData } from './department-list';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DepartmentListService {
  private departments: DepartmentListData[] = [];

  constructor(private http: HttpClient) { }

  

}
