import { AfterViewInit, Component, OnInit, ViewChild } from "@angular/core";
import { TripDataSource } from "../trip-data-source";
import { TripService } from "../trip.service";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { RouterModule } from "@angular/router";
import { MatDividerModule } from "@angular/material/divider";
import { MatInputModule } from "@angular/material/input";
import { FormsModule } from "@angular/forms";
import { MatSnackBar } from "@angular/material/snack-bar";
import { DialogService } from "../dialog.service";

@Component({
	selector: "app-trip-history",
	imports: [MatTableModule, MatPaginatorModule, MatButtonModule, RouterModule, MatDividerModule, MatInputModule, FormsModule],
	templateUrl: "./trip-history.component.html",
	styleUrl: "./trip-history.component.scss"
})
export class TripHistoryComponent implements OnInit, AfterViewInit {
	public dataSource!: TripDataSource;
	public displayedColumns: string[] = ["distance", "business", "date", "emissionType", "update", "delete"];
	public defaultPageSize: number = 10;
	public tripAmount!: number;
	public newDistance: Record<number, number> = {};

	@ViewChild(MatPaginator)
	private paginator!: MatPaginator;

	public constructor(
		private tripService: TripService,
		private dialogService: DialogService,
		private matSnackBar: MatSnackBar
	) {}

	/**
	 * Updates the distance of a trip at a specific index on the currently displayed page of the table.
	 * @param index The index of the trip to be edited
	 * @author Robin Walthuis
	 */
	public async updateTrip(index: number): Promise<void> {
		if (this.newDistance[index]) {
			this.dialogService.openConfirmationDialog("Bewerk rit", () => {
				this.tripService.updateTrip(index, this.paginator.pageIndex, this.paginator.pageSize, this.newDistance[index]);
			});
		} else {
			this.matSnackBar.open("Afstand niet ingevuld", "Sluiten", { duration: 3000, verticalPosition: "top" });
		}
	}

	/**
	 * Deletes a trip at a specific index on the currently displayed page of the table.
	 * @param index The index of the trip to be deleted
	 * @author Robin Walthuis
	 */
	public async deleteTrip(index: number): Promise<void> {
		this.dialogService.openConfirmationDialog("Verwijder rit", async () => {
			await this.tripService.deleteTrip(index, this.paginator.pageIndex, this.paginator.pageSize);
			this.tripAmount = await this.tripService.getTripAmount();
		});
	}

	/**
	 * It is invoked only once when its instantiated.
	 * @author Robin Walthuis
	 */
	public async ngOnInit(): Promise<void> {
		this.dataSource = new TripDataSource(this.tripService);
		this.tripAmount = await this.tripService.getTripAmount();
		await this.dataSource.loadTrips(0, this.defaultPageSize);
	}

	/**
	 * It is invoked only once when the view is instantiated.
	 * @author Robin Walthuis
	 */
	public ngAfterViewInit(): void {
		this.paginator.page.subscribe(() => {
			this.newDistance = {};
			this.dataSource.loadTrips(this.paginator.pageIndex, this.paginator.pageSize);
		});
	}
}
