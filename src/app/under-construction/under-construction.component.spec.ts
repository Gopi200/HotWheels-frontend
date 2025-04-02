import { ComponentFixture, TestBed } from "@angular/core/testing";

import { UnderConstructionComponent } from "./under-construction.component";
import { RouterModule } from "@angular/router";
import { routes } from "../app.routes";

describe("UnderConstructionComponent", () => {
  let component: UnderConstructionComponent;
  let fixture: ComponentFixture<UnderConstructionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnderConstructionComponent, RouterModule.forRoot(routes)]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnderConstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
