import { AfterViewInit, Component, OnInit, ViewChild } from "@angular/core";
import { TripDataSource } from "../trip-data-source";
import { TripService } from "../trip.service";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { RouterModule } from "@angular/router";
import { MatDividerModule } from "@angular/material/divider";

@Component({
	selector: "app-trip-history",
	imports: [MatTableModule, MatPaginatorModule, MatButtonModule, RouterModule, MatDividerModule],
	templateUrl: "./trip-history.component.html",
	styleUrl: "./trip-history.component.scss"
})
export class TripHistoryComponent implements OnInit, AfterViewInit {
	public dataSource!: TripDataSource;
	public displayedColumns: string[] = ["distance", "business", "date", "emissionType"];
	public defaultPageSize: number = 10;
	public tripAmount!: number;

	@ViewChild(MatPaginator)
	private paginator!: MatPaginator;

	public constructor(private tripService: TripService) {}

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
			this.dataSource.loadTrips(this.paginator.pageIndex, this.paginator.pageSize);
		});
	}
}
