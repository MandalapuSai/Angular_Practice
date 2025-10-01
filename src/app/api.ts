import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class Api {


  constructor(private http: HttpClient) {

  }

  GetData() {
    return this.http.get("https://jsonplaceholder.typicode.com/users")
  }

  PostApi(data: any){
    return this.http.post("https://dummyjson.com/posts/add",data)
  }

//   {
//     "title": "I am in love with someone.",
//     "userId": "5"
// }


}
