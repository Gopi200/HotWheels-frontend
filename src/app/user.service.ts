import { Injectable } from "@angular/core";
import { RequestLoginData, ResponseLoginData, ResponseLoginInterface } from "./logindata.model";
import { HttpResponse } from "@angular/common/http";
import { RequestHandlerService } from "./request-handler.service";
import { AccountListInterface } from "./accountlist";
import { BehaviorSubject } from "rxjs";
import { RequestAccountCreation, ResponseAccountData, ResponseAccountInterface } from "./accountcreation.model";

@Injectable({
    providedIn: "root"
})
export class UserService {
    private accounts: AccountListInterface[] = [];
    private accountSetLength: number = 50;
    private accountAmount: number = -1;
    private accountSubject: BehaviorSubject<AccountListInterface[]> = new BehaviorSubject<AccountListInterface[]>([]);

    public constructor(private requestHandlerService: RequestHandlerService) { }

    /**
     * Sends a request to the backend to create a new account.
     * @param newAccount is the data of the new account.
     * @returns a status code and the newly generated password.
     * @author Finn Tigchelaar
     */
    public async createAccountRequest(newAccount: RequestAccountCreation): Promise<ResponseAccountData> {
        const response: HttpResponse<ResponseAccountInterface> = await this.requestHandlerService.fetch("/admin/account-creation", "POST", { body: newAccount });
        return new ResponseAccountData(response.status, response.body!);
    }

    /**
     * Gets a set of account form the backend.
     * @param pageNumber Is the number of the page.
     * @param pageSize Is the size of the page.
     * @returns a status code.
     * @author Finn Tigchelaar
     */
    private async getAccountList(pageNumber: number, pageSize: number): Promise<number> {
        while (
            (pageNumber + 2) * pageSize > this.accounts.length &&
            this.accounts.length < this.accountAmount
        ) {
            const setNumber: number = Math.floor(this.accounts.length / this.accountSetLength);
            const response: HttpResponse<AccountListInterface[]> = await this.requestHandlerService.fetch(`/admin/accountlist/${setNumber}`, "GET");

            if (response.status === 200) {
                response.body!.forEach((accountData) => {
                    this.accounts.push({
                        firstname: accountData.firstname,
                        lastname: accountData.lastname,
                        email: accountData.email,
                        department: accountData.department,
                        role: accountData.role,
                        emission: accountData.emission
                    });
                });
            }

            return response.status;
        }

        return -1;
    }

    /**
     * Updates the list of accounts.
     * @param pageNumber Is the number of the page.
     * @param pageSize Is the size of the page.
     * @returns a status code.
     * @author Finn Tigchelaar
     */
    public async updateAccounts(
        pageNumber: number,
        pageSize: number
    ): Promise<number> {
        const status: number = await this.getAccountList(pageNumber, pageSize);

        this.accountSubject.next(
            this.accounts.slice(pageNumber * pageSize, (pageNumber + 1) * pageSize)
        );
        return status;
    }

    /**
     * A variant of Subject that requires an initial value and emits its current value whenever it is subscribed to.
     * @returns A variant of Subject that requires an initial value and emits its current value whenever it is subscribed to.
     * @author Finn Tigchelaar
     */
    public getAccountSubject(): BehaviorSubject<AccountListInterface[]> {
        return this.accountSubject;
    }

    /**
     * Gets the amount of accounts from the backend.
     * @returns the amount of accounts.
     * @author Finn Tigchelaar
     */
    public async getAccountAmount(): Promise<number> {
        if (this.accountAmount === -1) {
            const response: HttpResponse<{ count: number; }> = await this.requestHandlerService.fetch(`/admin/accountlist/amount`, "GET");
            this.accountAmount = response.body!.count;
        }

        return this.accountAmount;
    }

    /**
     * Sends a request to log in to the back-end.
     * @param loginData An object containing the email and the password of the user loggin in.
     * @returns A ResponseData object containing a status code and a response body containing a role.
     * @author Finn Tigchelaar
     */
    public async loginRequest(loginData: RequestLoginData): Promise<ResponseLoginData> {
        const response: HttpResponse<ResponseLoginInterface> = await this.requestHandlerService.fetch("/login", "POST", { body: loginData });
        return new ResponseLoginData(response.status, response.body!);
    }

    /**
     * Sets the session id cookie to be expired.
     * @author Robin Walthuis
     */
    private deleteSessionIdCookie(): void {
        document.cookie = "sessionId=; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }

    /**
     * Goes through all the steps required to properly log out a user.
     * @author Robin Walthuis
     */
    public async logOut(): Promise<void> {
        await this.sendLogOutRequest();
        this.deleteSessionIdCookie();
        sessionStorage.removeItem("Role");
    }

    /**
     * Requests to delete the session.
     * @returns The response status
     * @author Robin Walthuis
     */
    private async sendLogOutRequest(): Promise<number> {
        const response: HttpResponse<string> = await this.requestHandlerService.fetch("/session", "DELETE");
        return response.status;
    }
}