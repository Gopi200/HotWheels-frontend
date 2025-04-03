import { Injectable } from '@angular/core';
import { RequestLoginData, ResponseData, ResponseInterface } from './userdata.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { AccountListInterface } from './accountlist';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private accounts: AccountListInterface[] = [];
    private accountSetLength = 50;
    private accountAmount: number = -1;
    private accountSubject = new BehaviorSubject<AccountListInterface[]>([]);


    constructor(private httpClient: HttpClient) { }

    async loginFetchRequest(loginData: RequestLoginData): Promise<ResponseData> {
        try {
            const response = await firstValueFrom(
                this.httpClient.post<ResponseInterface>(
                    'http://localhost:3002/login',
                    loginData,
                    {
                        withCredentials: true,
                        observe: "response"
                    },
                ));
            return new ResponseData(response.status, response.body!);
        } catch (error: any) {
            return new ResponseData(error.status, error.body!);
        }
    }

    /**
     * Requests to delete the session
     * @returns The response status
     */
    async logOut(): Promise<number> {
        const response = await firstValueFrom(this.httpClient.delete("http://localhost:3002/session", { withCredentials: true, observe: "response", responseType: "text" }));
        return response.status;
    }

    private async getAccountHistory(pageNumber: number, pageSize: number): Promise<void> {
        while (
            (pageNumber + 2) * pageSize > this.accounts.length &&
            this.accounts.length < this.accountAmount
        ) {
            const setNumber = Math.floor(this.accounts.length / this.accountSetLength);
            const response = await firstValueFrom(
                this.httpClient.get<AccountListInterface[]>(
                    `http://localhost:3002/accountlist/${setNumber}`,
                    {
                        withCredentials: true,
                    }
                )
            );
            response.forEach((accountData) => {
                this.accounts.push({
                    firstname: accountData.firstname,
                    lastname: accountData.lastname,
                    email: accountData.email,
                    department: accountData.department,
                    role: accountData.role
                });
            });
        }
    }

    public async updateAccounts(
        pageNumber: number,
        pageSize: number
    ): Promise<void> {
        await this.getAccountHistory(pageNumber, pageSize);

        this.accountSubject.next(
            this.accounts.slice(pageNumber * pageSize, (pageNumber + 1) * pageSize)
        );
    }

    public getAccountSubject(): BehaviorSubject<AccountListInterface[]> {
        return this.accountSubject;
    }

    public async getAccountAmount(): Promise<number> {
        if (this.accountAmount === -1) {
            const response = await firstValueFrom(
                this.httpClient.get<{ count: number; }>(
                    'http://localhost:3002/accountlist/amount',
                    {
                        withCredentials: true,
                    }
                )
            );
            this.accountAmount = response.count;
        };
        return this.accountAmount;
    }
}