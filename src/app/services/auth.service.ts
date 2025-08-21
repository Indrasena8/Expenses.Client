import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthResponse } from '../models/authresponse';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = "http://localhost:5298/api/Auth";
  private currentUserSubject = new BehaviorSubject<string | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) { 
    const token = localStorage.getItem('token');
    if(token){
      this.currentUserSubject.next('user');
    }
  }
  login(credentails: User): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(this.apiUrl+"/Login",credentails)
          .pipe(
            tap((response)=>{
              localStorage.setItem('token', response.token);
              this.currentUserSubject.next('user');
            })
          );
  }
  register(credentails: User): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(this.apiUrl+"/Register",credentails)
        .pipe(
          tap((response)=>{
            localStorage.setItem('token', response.token);
            this.currentUserSubject.next('user');
          })
        );
  }

  logout():void{
    localStorage.removeItem("token");
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }
  isAuthenticated():boolean{
    return !!localStorage.getItem('token');
  }
  getToken():string | null{
    return localStorage.getItem('token');
  }
}
