import { AccountListInterface } from "./accountlist";
import { AccountListDataSource } from "./accountlist-data-source";
import { UserService } from "./user.service";
import { CollectionViewer } from "@angular/cdk/collections";
import { BehaviorSubject, Observable, of } from "rxjs";

describe("AccountListDataSource", () => {
	let dataSource: AccountListDataSource;
	let userServiceMock: jasmine.SpyObj<UserService>;

	beforeEach(() => {
		userServiceMock = jasmine.createSpyObj("UserService", ["getAccountSubject", "updateAccounts"]);
		userServiceMock.getAccountSubject.and.returnValue(new BehaviorSubject<AccountListInterface[]>([]));
		dataSource = new AccountListDataSource(userServiceMock);
	});

	it("should connect and return an observable", () => {
		const collectionViewer: CollectionViewer = { viewChange: of() };
		const result: Observable<readonly AccountListInterface[]> = dataSource.connect(collectionViewer);
		expect(result).toBeTruthy();
		expect(userServiceMock.getAccountSubject).toHaveBeenCalled();
	});

	it("should disconnect without errors", () => {
		const collectionViewer: CollectionViewer = { viewChange: of() };
		expect(() => dataSource.disconnect(collectionViewer)).not.toThrow();
	});

	it("should load accounts and return a status code", async () => {
		userServiceMock.updateAccounts.and.returnValue(Promise.resolve(200));
		const status: number = await dataSource.loadAccounts(1, 10);
		expect(status).toBe(200);
		expect(userServiceMock.updateAccounts).toHaveBeenCalledWith(1, 10);
	});
});
