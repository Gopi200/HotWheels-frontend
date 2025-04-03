import { CollectionViewer, DataSource } from "@angular/cdk/collections";
import { BehaviorSubject, Observable } from "rxjs";
import { AccountListInterface } from "./accountlist";
import { UserService } from "./user.service";


export class AccountListDataSource implements DataSource<AccountListInterface> {

    public constructor(private UserService: UserService) { }

    public connect(collectionViewer: CollectionViewer): Observable<readonly AccountListInterface[]> {
        return this.UserService.getAccountSubject().asObservable();
    }
    public disconnect(collectionViewer: CollectionViewer): void {
        this.UserService.getAccountSubject().complete();
    }

    public loadAccounts(pageNumber: number, pageSize: number) {
        this.UserService.updateAccounts(pageNumber, pageSize);
    }
}