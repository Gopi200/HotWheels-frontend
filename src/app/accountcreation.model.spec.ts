import { RequestAccountCreation, ResponseAccountData, ResponseAccountInterface } from "./accountcreation.model";

describe("Accountcreation", () => {
	it("should create an instance", () => {
		expect(new RequestAccountCreation("test@example.com", "test", "example", "testing")).toBeTruthy();
	});

	it("should create an instance", () => {
		const body: ResponseAccountInterface = { password: "Password123" };
		expect(new ResponseAccountData(200, body)).toBeTruthy();
	});
});
