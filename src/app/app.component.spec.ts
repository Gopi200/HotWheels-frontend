import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AppComponent } from "./app.component";
import { RouterModule } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";
import { routes } from "./app.routes";
import { ErrorComponent } from "./error/error.component";
import { UnderConstructionComponent } from "./under-construction/under-construction.component";

describe("AppComponent", () => {
	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AppComponent, RouterModule.forRoot(routes)]
		}).compileComponents();
	});

	it("should create the app", () => {
		const fixture: ComponentFixture<AppComponent> = TestBed.createComponent(AppComponent);
		const app: AppComponent = fixture.componentInstance;
		expect(app).toBeTruthy();
	});

	it(`should have the 'hot-wheels' title`, () => {
		const fixture: ComponentFixture<AppComponent> = TestBed.createComponent(AppComponent);
		const app: AppComponent = fixture.componentInstance;
		expect(app.title).toEqual("hot-wheels");
	});

	it(`should display error page on a nonexistent route`, async () => {
		const routerHarness: RouterTestingHarness = await RouterTestingHarness.create("error-page");
		expect(routerHarness.routeDebugElement?.context instanceof ErrorComponent).toBeTrue();
	});

	it(`should display under construction page on an unfinished route`, async () => {
		const routerHarness: RouterTestingHarness = await RouterTestingHarness.create("in-aanmaak");
		expect(routerHarness.routeDebugElement?.context instanceof UnderConstructionComponent).toBeTrue();
	});
});
