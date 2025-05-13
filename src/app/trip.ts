export interface TripRow {
	distance: number;
	business: string;
	date: string;
}

export interface Trip {
	distance: number;
	business: boolean;
	date: number;
	emissionType: string;
}

export interface TripSet {
	days: { distance: number; emissionType: string; date: number }[];
	business: boolean;
}

export class TripResponse {
	public statusCode: number;
	public body: TripSet;

	public constructor(statusCode: number, body: TripSet) {
		this.statusCode = statusCode;
		this.body = body;
	}
}