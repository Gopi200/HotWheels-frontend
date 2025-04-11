import { TestBed } from "@angular/core/testing";
import { provideHttpClientTesting, HttpTestingController, TestRequest } from "@angular/common/http/testing";
import { UserService } from "./user.service";
import { provideHttpClient } from "@angular/common/http";
import { RequestLoginData, ResponseLoginData } from "./logindata.model";

describe("UserService", () => {
    let service: UserService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        // Configure the testing module with the UserService and HTTP testing utilities
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()]
        });
        // Inject the UserService and HttpTestingController for use in tests
        service = TestBed.inject(UserService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        // Verify that no HTTP requests are left outstanding after each test
        httpMock.verify();
    });

    it("Should be created", () => {
        // Test to ensure the UserService is successfully created
        expect(service).toBeTruthy();
    });

    it("Should send a login request and return a ResponseData object", async () => {
        // Arrange: Create login data and mock response
        const loginData: RequestLoginData = new RequestLoginData("testuser@example.com", "Password123");
        const mockResponse: ResponseLoginData = new ResponseLoginData(200, { role: "Login successful" });

        // Act: Call the loginFetchRequest method
        const promise: Promise<ResponseLoginData> = service.loginRequest(loginData);

        // Assert: Verify the HTTP request details
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        expect(req.request.method).toBe("POST"); // Ensure the HTTP method is POST
        expect(req.request.body).toEqual(jasmine.objectContaining({ email: "testuser@example.com", password: "Password123" })); // Check the request body

        // Simulate a successful response
        req.flush(mockResponse.body, { status: mockResponse.statusCode, statusText: "OK" });

        // Verify the response returned by the service
        const response: ResponseLoginData = await promise;
        expect(response).toEqual(mockResponse);
    });

    it("Should send credentials with the request", () => {
        // Arrange: Create login data
        const loginData: RequestLoginData = new RequestLoginData("user@example.com", "Password123");

        // Act: Call the loginFetchRequest method
        service.loginRequest(loginData);

        // Assert: Verify that the request includes credentials
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        expect(req.request.withCredentials).toBeTrue();
    });

    it("Should send requests to the correct URL", () => {
        // Arrange: Create login data
        const loginData: RequestLoginData = new RequestLoginData("user@example.com", "Password123");

        // Act: Call the loginFetchRequest method
        service.loginRequest(loginData);

        // Assert: Verify that the request is sent to the correct URL
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        expect(req.request.url).toBe("http://localhost:3002/login");
    });

    it("should map the response to a ResponseData object", async () => {
        // Arrange: Create login data and mock response
        const loginData: RequestLoginData = new RequestLoginData("testuser@example.com", "Password123");
        const mockResponse: ResponseLoginData = new ResponseLoginData(200, { role: "Login successful" });

        // Act: Call the loginFetchRequest method
        const promise: Promise<ResponseLoginData> = service.loginRequest(loginData);

        // Assert: Verify the HTTP request details
        const req: TestRequest = httpMock.expectOne("http://localhost:3002/login");
        req.flush(mockResponse.body, { status: mockResponse.statusCode, statusText: "OK" });

        // Verify that the response is correctly mapped to a ResponseData object
        const response: ResponseLoginData = await promise;
        expect(response).toEqual(mockResponse);
    });
});
