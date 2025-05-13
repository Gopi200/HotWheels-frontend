import { ChangePassword } from "./changepassword.model";

describe("Changepassword", () => {
	it("should create an instance", () => {
		expect(new ChangePassword("Password123", "Password456")).toBeTruthy();
	});
});
