import { Component, OnInit } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { EmissionService } from "../emission.service";

@Component({
	selector: "app-dashboard",
	imports: [MatCardModule, MatDividerModule],
	templateUrl: "./dashboard.component.html",
	styleUrl: "./dashboard.component.scss"
})
export class DashboardComponent implements OnInit {
	public distance: number = 3000;
	public emission: number = 603.4;

	public constructor(private emissionService: EmissionService) {}

	/**
	 * Gets distance and emission when the component loads in.
	 * @author Robin Walthuis
	 */
	public async ngOnInit(): Promise<void> {
		const response: { distance: number; emission: number } = await this.emissionService.getEmission();
		this.distance = response.distance;
		this.emission = response.emission;
	}
}
