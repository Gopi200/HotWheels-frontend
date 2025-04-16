import { ComponentFixture, TestBed } from "@angular/core/testing";

import { YearreportComponent } from "./yearreport.component";
import { HarnessLoader } from "@angular/cdk/testing";
import { RouterModule } from "@angular/router";
import { routes } from "../app.routes";
import { provideHttpClient, withFetch } from "@angular/common/http";

describe("YearreportComponent", () => {
  let component: YearreportComponent;
  let fixture: ComponentFixture<YearreportComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YearreportComponent, RouterModule.forRoot(routes)],
      providers: [provideHttpClient(withFetch())]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YearreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
