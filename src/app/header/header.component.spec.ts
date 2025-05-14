import { ComponentFixture, TestBed } from "@angular/core/testing";
import { HeaderComponent } from "./header.component";
import { Router, RouterModule } from "@angular/router";
import { routes } from "../app.routes";
import { MatMenuHarness, MatMenuItemHarness } from "@angular/material/menu/testing";
import { MatButtonHarness } from "@angular/material/button/testing";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("HeaderComponent", () => {
	let component: HeaderComponent;
	let fixture: ComponentFixture<HeaderComponent>;
	let loader: HarnessLoader;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [HeaderComponent, RouterModule.forRoot(routes)],
			providers: [provideHttpClient(withFetch())]
		}).compileComponents();

		fixture = TestBed.createComponent(HeaderComponent);
		loader = TestbedHarnessEnvironment.loader(fixture);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});

	it("should link to non-error pages", async () => {
		const router: Router = TestBed.inject(Router);
		router.initialNavigation();

		const buttonharnesses: MatButtonHarness[] = await loader.getAllHarnesses(MatButtonHarness.with({ selector: ":not(.mat-mdc-menu-trigger" }));

		for (let i: number = 0; i < buttonharnesses.length; i++) {
			await buttonharnesses[i].click();
			expect(
				routes.find((route) => {
					return route.path === router.url.substring(1);
				}) !== undefined
			).toBeTrue();
		}

		const menuharnesses: MatMenuHarness[] = await loader.getAllHarnesses(MatMenuHarness);
		let menuItemHarnesses: MatMenuItemHarness[] = [];

		for (let i: number = 0; i < menuharnesses.length; i++) {
			await menuharnesses[i].open();
			menuItemHarnesses = menuItemHarnesses.concat(await menuharnesses[i].getItems({ text: /^(?!Log uit$).*$/ }));
		}

		for (let i: number = 0; i < menuItemHarnesses.length; i++) {
			await menuItemHarnesses[i].click();
			expect(
				routes.find((route) => {
					return route.path === router.url.substring(1);
				})
			).toBeTruthy();
		}
	});
});
