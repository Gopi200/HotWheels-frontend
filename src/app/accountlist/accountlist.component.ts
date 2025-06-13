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
import { MatSelectModule } from "@angular/material/select";
import { DepartmentListService } from "../department-list.service";
import { ResponseDepartmentData } from "../department-list";
import { Role } from "../role";
import { NgFor } from "@angular/common";
import { DialogService } from "../dialog.service";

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
		private dialogService: DialogService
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
		this.dialogService.openConfirmationDialog("Verwijder gebruiker", () => {
			this.handleAccountDeletion(user);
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
			this.matSnackBar.open(`Account succesvol verwijderd`, "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}

	/**
	 * Opens the dialog.
	 * @param user is the data of the user that needs to be updated.
	 * @author Finn Tigchelaar
	 */
	public openChangeDialog(user: string): void {
		this.dialogService.openConfirmationDialog("Bewerk gebruiker", () => {
			this.handleAccountChange(user);
		});
	}

	/**
	 * Handles the response of the backend.
	 * @param user is the data of the user that needs to be updated.
	 * @author Finn Tigchelaar
	 */
	private async handleAccountChange(user: string): Promise<void> {
		const response: number = await this.userService.updateAccount(user);

		if (response === 200) {
			this.matSnackBar.open(`Account succesvol aangepast`, "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}

	private async handleRolesAndDepartments(): Promise<void> {
		const departments: ResponseDepartmentData[] = await this.departmentService.departmentListFetchrequest();
		this.departments = departments.map((d: ResponseDepartmentData) => d.name);
		const roles: Role[] = await this.userService.getAllRoles();
		this.roles = roles.map((r: Role) => r.name);
	}
}
