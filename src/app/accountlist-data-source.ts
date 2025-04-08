import { CollectionViewer, DataSource } from "@angular/cdk/collections";
import { Observable } from "rxjs";
import { AccountListInterface } from "./accountlist";
import { UserService } from "./user.service";


export class AccountListDataSource implements DataSource<AccountListInterface> {

    public constructor(private userService: UserService) { }

    /**
     * Connects a collection viewer (such as a data-table) to this data source. Note that the stream provided will be accessed during change detection and should not directly change values that are bound in template views.
     * @param _collectionViewer The component that exposes a view over the data provided by this data source.
     * @returns — Observable that emits a new value when the data changes.
     * @author Finn Tigchelaar 
     */
    public connect(_collectionViewer: CollectionViewer): Observable<readonly AccountListInterface[]> {
        return this.userService.getAccountSubject().asObservable();
    }

    /**
     * Disconnects a collection viewer (such as a data-table) from this data source. Can be used to perform any clean-up or tear-down operations when a view is being destroyed.
     * @param _collectionViewer The component that exposes a view over the data provided by this data source.
     * @author Finn Tigchelaar
     */
    //eslint-disable-next-line @typescript-eslint/no-empty-function
    public disconnect(_collectionViewer: CollectionViewer): void { }

    /**
     * Loads the accounts from the backend.
     * @param pageNumber Is the number of the page.
     * @param pageSize Is the size of the page.
     * @returns a status code.
     * @author Finn Tigchelaar
     */
    public async loadAccounts(pageNumber: number, pageSize: number): Promise<number> {
        const status: number = await this.userService.updateAccounts(pageNumber, pageSize);
        return status;
    }
}