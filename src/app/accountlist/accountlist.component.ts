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
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { DeleteDialogBodyComponent } from "../dialog-body copy/deletedialog-body.component";

@Component({
	selector: "app-account-list",
	imports: [MatTableModule, MatPaginatorModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDividerModule, MatIconModule, RouterModule],
	templateUrl: "./accountlist.component.html",
	styleUrl: "./accountlist.component.scss"
})
export class AccountListComponent implements OnInit, AfterViewInit {
	protected displayedColumns: string[] = ["firstname", "lastname", "email", "department", "role", "emission", "delete"];
	protected dataSource!: AccountListDataSource;
	protected defaultPageSize: number = 10;
	protected accountAmount!: number;

	@ViewChild(MatPaginator)
	private paginator!: MatPaginator;

	public constructor(
		private userService: UserService,
		private router: Router,
		private matSnackBar: MatSnackBar,
		private dialog: MatDialog
	) {}

	/**
	 * It is invoked only once when its instantiated.
	 * @author Finn Tigchelaar
	 */
	public async ngOnInit(): Promise<void> {
		this.dataSource = new AccountListDataSource(this.userService);
		this.accountAmount = await this.userService.getAccountAmount();
		await this.dataSource.loadAccounts(0, this.defaultPageSize);
	}

	/**
	 * It is invoked only once when the view is instantiated.
	 * @author Finn Tigchelaar
	 */
	public ngAfterViewInit(): void {
		this.paginator.page.subscribe(() => {
			this.dataSource.loadAccounts(this.paginator.pageIndex, this.paginator.pageSize);
		});
	}

	/**
	 * Opens the dialog.
	 * @param user is the data of the user that needs to be deleted
	 * @author Finn Tigchelaar
	 */
	public openDialog(user: string): void {
		const dialogRef: MatDialogRef<DeleteDialogBodyComponent> = this.dialog.open(DeleteDialogBodyComponent, {
			width: "400px",
			data: user
		});

		dialogRef.afterClosed().subscribe((result) => {
			if (result === "bevestigd") {
				this.handleAccountDeletion(user);
			}
		});
	}

	/**
	 * Handles the response of the backend.
	 * @param user is the data of the user that needs to be deleted
	 * @author Finn Tigchelaar
	 */
	private async handleAccountDeletion(user: string): Promise<void> {
		const response: number = await this.userService.deleteAccount(user);

		if (response === 200) {
			location.reload();
			this.matSnackBar.open("Account succesvol verwijdert", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (response === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else {
			this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
