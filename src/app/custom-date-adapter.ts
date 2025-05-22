import { NativeDateAdapter } from "@angular/material/core";

export class CustomDateAdapter extends NativeDateAdapter {
	/**
	 * Gets the first day of the week.
	 * @returns — The first day of the week (0-indexed, 0 = Sunday).
	 * @author Robin Walthuis
	 */
	public override getFirstDayOfWeek(): number {
		return 1;
	}
}
