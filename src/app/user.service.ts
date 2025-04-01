import { Injectable } from '@angular/core';
import { RequestLoginData, ResponseData } from './userdata.model';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    constructor(private httpClient: HttpClient) { }

    async loginFetchRequest(loginData: RequestLoginData): Promise<ResponseData> {
        return new Promise<ResponseData>((resolve, reject) => {
            this.httpClient.post<string>('http://localhost:3002/login', loginData, { withCredentials: true, observe: "response" })
                .subscribe({
                    next: (response) => {
                        resolve(new ResponseData(response.status, response.body as string));
                    },
                    error: (error) => { resolve(new ResponseData(error.status, error.error as string)); }
                });
        });
    }

    /**
     * Requests to delete the session
     * @returns The response status
     */
    async logOut(): Promise<number> {
        const response = await firstValueFrom(this.httpClient.delete("http://localhost:3002/session", {withCredentials: true, observe: "response", responseType:"text"}))
        return response.status
    }
}