import { RequestAccountCreation } from "./accountcreation.model";

describe("Accountcreation", () => {
    it("should create an instance", () => {
        expect(new RequestAccountCreation("test@example.com", "test", "example", "testing")).toBeTruthy();
    });
});
