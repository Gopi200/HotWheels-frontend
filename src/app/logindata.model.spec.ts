import { RequestLoginData, ResponseLoginData } from "./logindata.model";

describe("UserData", () => {
    it("should create an instance of RequestLoginData", () => {
        expect(new RequestLoginData("finn@hva.nl", "Password")).toBeTruthy();
    });

    it("should create an instance of ResponseData", () => {
        expect(new ResponseLoginData(200, { role: "ADMIN" })).toBeTruthy();
    });
});
