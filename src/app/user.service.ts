import { Injectable } from '@angular/core';
import { RequestLoginData, ResponseData, ResponseInterface } from './userdata.model';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    constructor(private httpClient: HttpClient) { }

    async loginFetchRequest(loginData: RequestLoginData): Promise<ResponseData> {
        return new Promise<ResponseData>((resolve, reject) => {
            this.httpClient.post<ResponseInterface>('http://localhost:3002/login', loginData, { withCredentials: true, observe: "response" })
                .subscribe({
                    next: (response) => {
                        resolve(new ResponseData(response.status, response.body as ResponseInterface));
                    },
                    error: (error) => { resolve(new ResponseData(error.status, error.error as ResponseInterface)); }
                });
        });
    }
}