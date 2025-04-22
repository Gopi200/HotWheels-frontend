import { AfterViewInit, Component, OnInit, ViewChild } from "@angular/core";
import { MatTableModule } from "@angular/material/table";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { AccountListDataSource } from "../accountlist-data-source";
import { UserService } from "../user.service";
import { FormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatDividerModule } from "@angular/material/divider";
import { Router, RouterModule } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";

@Component({
    selector: "app-account-list",
    imports: [MatTableModule, MatPaginatorModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDividerModule, MatIconModule, RouterModule],
    templateUrl: "./accountlist.component.html",
    styleUrl: "./accountlist.component.scss"
})
export class AccountListComponent implements OnInit, AfterViewInit {

    protected displayedColumns: string[] = ["firstname", "lastname", "email", "department", "role", "emission"];
    protected dataSource!: AccountListDataSource;
    protected defaultPageSize: number = 10;
    protected accountAmount!: number;

    @ViewChild(MatPaginator)
    private paginator!: MatPaginator;

    public constructor(private userService: UserService, private router: Router, private matSnackBar: MatSnackBar) {
    }

    /**
     * It is invoked only once when its instantiated.
     * @author Finn Tigchelaar
     */
    public async ngOnInit(): Promise<void> {
        this.dataSource = new AccountListDataSource(this.userService);
        this.accountAmount = await this.userService.getAccountAmount();
        const status: number = await this.dataSource.loadAccounts(0, this.defaultPageSize);
        this.handleError(status);
    }

    /**
     * It is invoked only once when the view is instantiated.
     * @author Finn Tigchelaar
     */
    public ngAfterViewInit(): void {
        this.paginator.page.subscribe(() => { this.dataSource.loadAccounts(this.paginator.pageIndex, this.paginator.pageSize); });
    }

    /**
     * Handles the error for the accountlist page.
     * @param status from the backend.
     * @author Finn Tigchelaar
     */
    public handleError(status: number): void {
        if (status === -1 || status === 200) {
            return;
        } else if (status === 401) {
            this.userService.logOut();
        } else if (status === 403) {
            this.router.navigate(["/"]);
        } else if (status === 204) {
            this.matSnackBar.open("Er kon geen data worden opgehaald", "Sluiten", { duration: 3000, verticalPosition: "top" });
        } else if (status === 500) {
            this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
        } else {
            this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
        }
    }
}