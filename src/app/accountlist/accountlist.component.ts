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
import { DeleteDialogBodyComponent } from "../delete-dialog-body/deletedialog-body.component";
import { UpdateDialogBodyComponent } from "../update-dialog-body/updatedialog-body.component";
import { MatSelectModule } from "@angular/material/select";
import { DepartmentListService } from "../department-list.service";
import { ResponseDepartmentData } from "../department-list";
import { Role } from "../role";
import { NgFor } from "@angular/common";

@Component({
	selector: "app-account-list",
	imports: [MatTableModule, MatPaginatorModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDividerModule, MatIconModule, RouterModule, MatSelectModule, NgFor],
	templateUrl: "./accountlist.component.html",
	styleUrl: "./accountlist.component.scss"
})
export class AccountListComponent implements OnInit, AfterViewInit {
	protected displayedColumns: string[] = ["firstname", "lastname", "email", "department", "role", "emission", "change", "delete"];
	protected dataSource!: AccountListDataSource;
	protected defaultPageSize: number = 10;
	protected accountAmount!: number;
	protected departments: string[] = [];
	protected roles: string[] = [];

	@ViewChild(MatPaginator)
	private paginator!: MatPaginator;

	public constructor(
		private userService: UserService,
		private departmentService: DepartmentListService,
		private router: Router,
		private matSnackBar: MatSnackBar,
		private dialog: MatDialog
	) {}

	/**
	 * It is invoked only once when its instantiated.
	 * @author Finn Tigchelaar
	 */
	public async ngOnInit(): Promise<void> {
		this.handleRolesAndDepartments();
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
	public openDeleteDialog(user: string): void {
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
		this.handleResponse(response, "verwijdert");
	}

	/**
	 * Opens the dialog.
	 * @param user is the data of the user that needs to be updated.
	 * @author Finn Tigchelaar
	 */
	public openChangeDialog(user: string): void {
		const dialogRef: MatDialogRef<DeleteDialogBodyComponent> = this.dialog.open(UpdateDialogBodyComponent, {
			width: "400px",
			data: user
		});

		dialogRef.afterClosed().subscribe((result) => {
			if (result === "bevestigd") {
				this.handleAccountChange(user);
			}
		});
	}

	/**
	 * Handles the response of the backend.
	 * @param user is the data of the user that needs to be updated.
	 * @author Finn Tigchelaar
	 */
	private async handleAccountChange(user: string): Promise<void> {
		const response: number = await this.userService.updateAccount(user);
		this.handleResponse(response, "geupdate");
	}

	private async handleRolesAndDepartments(): Promise<void> {
		const departments: ResponseDepartmentData[] = await this.departmentService.departmentListFetchrequest();
		this.departments = departments.map((d: ResponseDepartmentData) => d.name);
		const roles: Role[] = await this.userService.getAllRoles();
		this.roles = roles.map((r: Role) => r._name);
	}

	/**
	 * Handles the response that comes from the backend.
	 * @param response is the status die uit de backend komt.
	 * @param text is de text dat gebruikt moet worden in de matsnackbar.
	 * @author Finn Tigchelaar
	 */
	private handleResponse(response: number, text: string): void {
		if (response === 200) {
			if (text === "verwijdert") {
				location.reload();
			}

			this.matSnackBar.open(`Account succesvol ${text}`, "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else if (response === 500) {
			this.matSnackBar.open("Serverfout, kom later terug", "Sluiten", { duration: 3000, verticalPosition: "top" });
		} else {
			this.matSnackBar.open("Een onbekende error is ontstaan", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}
}
