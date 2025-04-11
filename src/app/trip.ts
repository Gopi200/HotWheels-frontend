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
