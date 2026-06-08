import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IUser } from '../interface/IUser';
import { AppConstants } from '../util/appcontant';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  constructor(

    private http: HttpClient

  ) {}

  login(

    email: string,

    password: string

  ): Observable<IUser> {

    return this.http.post<IUser>(

      `${AppConstants.USER_API}/login`,

      {

        email,

        password

      }

    );

  }

  register(

    user: IUser

  ): Observable<IUser> {

    return this.http.post<IUser>(

      `${AppConstants.USER_API}`,

      user

    );

  }

  getUserById(

    id: number

  ): Observable<IUser> {

    return this.http.get<IUser>(

      `${AppConstants.USER_API}/get/${id}`

    );

  }

  updateUser(

    user: IUser

  ): Observable<IUser> {

    return this.http.put<IUser>(

      `${AppConstants.USER_API}`,

      user

    );

  }

  logout(): Observable<any> {

    return this.http.post(

      `${AppConstants.USER_API}/logout`,

      {}

    );

  }

  getCurrentUser(): IUser | null {

    const userStr =

    localStorage.getItem(

      AppConstants.USER_KEY

    );

    return userStr

      ? JSON.parse(userStr)

      : null;

  }

  setCurrentUser(

    user: IUser

  ): void {

    localStorage.setItem(

      AppConstants.USER_KEY,

      JSON.stringify(user)

    );

  }

  clearCurrentUser(): void {

    localStorage.removeItem(

      AppConstants.USER_KEY

    );

    localStorage.removeItem(

      AppConstants.TOKEN_KEY

    );

  }

}