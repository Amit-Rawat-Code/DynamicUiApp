import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LayoutResponse } from '../Models/layout-response';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  private baseUrl = environment.apiBaseUrl;
  private apiUrl = this.baseUrl+"/layout";

  /**
   *
   */
  constructor(private http:HttpClient) {  }

  getLayoutList():Observable<LayoutResponse[]>{
    return this.http.get<LayoutResponse[]>(this.apiUrl);
  }

  getLayoutById(id:number):Observable<LayoutResponse>{
    return this.http.get<LayoutResponse>(`${this.apiUrl}/${id}`);
  }

  postLayout(layout:LayoutResponse):Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/save`,layout);
  }

  updateLayout(layout:LayoutResponse,id:number):Observable<any>{
    return this.http.put<any>(`${this.apiUrl}/${id}`,layout);
  }
  
  deleteLayout(layout:LayoutResponse,id:number):Observable<any>{
    return this.http.put<any>(`${this.apiUrl}/delete/${id}`,layout);
  }

}
