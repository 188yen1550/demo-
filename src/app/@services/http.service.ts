import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
//
  constructor(private httpClient: HttpClient) { }
//選取
  getApi(url:string){
    return this.httpClient.get(url);
  }
//新增
  postApi(url:string,data:any){
    return this.httpClient.post(url,data);
  }
//更改
   putApi(url:string,data:any){
    return this.httpClient.put(url,data);
  }
//刪除
  delApi(url:string){
    return this.httpClient.get(url);
  }
}
