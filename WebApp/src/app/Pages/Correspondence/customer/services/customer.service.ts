import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map, Observable } from 'rxjs';
import { CustomerAdapter } from '../adapters/customer.adapter';
import { CustomerModel } from '../models/customer.model';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private customerUrl = this.mainUrl + `/Customer`;

  getAll(): Observable<CustomerModel[]> {
    const finalUrl = `${this.customerUrl}/CustomerList`;
    return this.http.get<ResultModel<CustomerModel[]>>(finalUrl).pipe(
      map(ResultAdapter.unwrapList),
      map((list) => list.map(CustomerAdapter.fromApi))
    );
  }

  // getById(id: number) {
  //   const finalUrl = `${this.customerUrl}/CustomerList`;
  //   return this.http
  //     .get<ResultModel<CustomerModel>>(`${this.customerUrl}/${id}`)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // add(customerModel: CustomerModel) {
  //   return this.http
  //     .post<ResultModel<CustomerModel>>(`${this.customerUrl}`, customerModel)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // update(dependency: CustomerModel, id: number) {
  //   return this.http
  //     .put<ResultModel<string>>(`${this.customerUrl}/${id}`, dependency)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // delete(id: number) {
  //   return this.http
  //     .delete<ResultModel<string>>(`${this.customerUrl}/${id}`)
  //     .pipe(map(ResultAdapter.unwrap));
  // }
}
