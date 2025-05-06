export interface Trip {
	days: { distance: number; emissionType: string; date: number }[];
	business: boolean;
}

export class TripResponse {
	public statusCode: number;
	public body: Trip;

	public constructor(statusCode: number, body: Trip) {
		this.statusCode = statusCode;
		this.body = body;
	}
}
