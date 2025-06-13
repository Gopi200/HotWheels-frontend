import { TripIdentifier } from "./trip-identifier";

export interface TripRow {
	distance: number;
	business: string;
	date: string;
	emissionType: string;
}

export interface Trip extends TripIdentifier {
	distance: number;
	emissionType: string;
}
