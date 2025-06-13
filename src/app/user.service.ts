import { Injectable } from "@angular/core";
import { HttpResponse } from "@angular/common/http";
import { RequestHandlerService } from "./request-handler.service";
import { AccountListInterface } from "./accountlist";
import { BehaviorSubject } from "rxjs";
import { ChangePassword, ResponsePasswordInterface } from "./changepassword.model";
import { RequestAccountCreation, ResponseAccountData, ResponseAccountInterface } from "./accountcreation.model";
import { StatusHandlerService } from "./status-handler.service";
import { Role } from "./role";

@Injectable({
	providedIn: "root"
})
export class UserService {
	private accounts: AccountListInterface[] = [];
	private accountSetLength: number = 50;
	private accountAmount: number = -1;
	private accountSubject: BehaviorSubject<AccountListInterface[]> = new BehaviorSubject<AccountListInterface[]>([]);

	public constructor(
		private requestHandlerService: RequestHandlerService,
		private statusHandlerService: StatusHandlerService
	) {}

	/**
	 * Sends a request to update the user.
	 * @returns a array of
	 * @author Finn Tigchelaar
	 */
	public async getAllRoles(): Promise<Role[]> {
		const response: HttpResponse<Role[]> = await this.requestHandlerService.fetch("/admin/get-roles", "GET");
		return response.body!;
	}

	/**
	 * Sends a request to update the user.
	 * @param user is the data of the user that needs to be updated
	 * @returns a statuscode
	 * @author Finn Tigchelaar
	 */
	public async updateAccount(user: string): Promise<number> {
		const response: HttpResponse<string> = await this.requestHandlerService.fetch("/admin/update-user", "PATCH", { body: user });
		this.statusHandlerService.defaultStatusHandler(response.status);
		return response.status;
	}

	/**
	 * Sends a request to delete the given user in the database.
	 * @param user is the data of the user that needs to be deleted
	 * @returns a statuscode
	 * @author Finn Tigchelaar
	 */
	public async deleteAccount(user: string): Promise<number> {
		const response: HttpResponse<string> = await this.requestHandlerService.fetch("/admin/delete-account", "DELETE", { body: user });
		this.statusHandlerService.defaultStatusHandler(response.status);
		return response.status;
	}

	/**
	 * Updates the password in the database.
	 * @param passwordData is an object with the different passwords.
	 * @returns a statuscode.
	 * @author Finn Tigchelaar
	 */
	public async updatePassword(passwordData: ChangePassword): Promise<number> {
		const response: HttpResponse<ResponsePasswordInterface> = await this.requestHandlerService.fetch("/employee/password", "PATCH", {
			body: { oldPassword: passwordData.oldPassword, newPassword: passwordData.newPassword }
		});
		return response.status;
	}

	/**
	 * Sends a request to the backend to create a new account.
	 * @param newAccount is the data of the new account.
	 * @returns a status code and the newly generated password.
	 * @author Finn Tigchelaar
	 */
	public async createAccountRequest(newAccount: RequestAccountCreation): Promise<ResponseAccountData> {
		const response: HttpResponse<ResponseAccountInterface> = await this.requestHandlerService.fetch("/admin/account-creation", "POST", { body: newAccount });
		this.statusHandlerService.createStatusHandler(response.status, "Account");
		return new ResponseAccountData(response.status, response.body!);
	}

	/**
	 * Gets a set of account form the backend.
	 * @param pageNumber Is the number of the page.
	 * @param pageSize Is the size of the page.
	 * @returns a status code.
	 * @author Finn Tigchelaar
	 */
	private async getAccountList(pageNumber: number, pageSize: number): Promise<void> {
		while ((pageNumber + 2) * pageSize > this.accounts.length && this.accounts.length < this.accountAmount) {
			const setNumber: number = Math.floor(this.accounts.length / this.accountSetLength);
			const response: HttpResponse<AccountListInterface[]> = await this.requestHandlerService.fetch(`/admin/accountlist/${setNumber}`, "GET");
			this.statusHandlerService.defaultStatusHandler(response.status);

			if (response.status === 200) {
				this.accounts = this.accounts.concat(response.body!);
			} else {
				break;
			}
		}
	}

	/**
	 * Updates the list of accounts.
	 * @param pageNumber Is the number of the page.
	 * @param pageSize Is the size of the page.
	 * @returns a status code.
	 * @author Finn Tigchelaar
	 */
	public async updateAccounts(pageNumber: number, pageSize: number): Promise<void> {
		await this.getAccountList(pageNumber, pageSize);

		this.accountSubject.next(this.accounts.slice(pageNumber * pageSize, (pageNumber + 1) * pageSize));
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
			const response: HttpResponse<{ count: number }> = await this.requestHandlerService.fetch(`/admin/accountlist/amount`, "GET");
			this.statusHandlerService.defaultStatusHandler(response.status);

			if (response.status === 200) {
				this.accountAmount = response.body!.count;
			}
		}

		return this.accountAmount;
	}
}
