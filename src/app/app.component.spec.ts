import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ErrorComponent } from './error/error.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, RouterModule.forRoot(routes)],
    }).compileComponents();
  });

    it('should create the app', () => {
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

  it(`should have the 'hot-wheels' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('hot-wheels');
  });

  it(`should display error page on a nonexistent route`, async () => {
    const routerHarness = await RouterTestingHarness.create("error-page")
    expect(routerHarness.routeDebugElement?.context instanceof ErrorComponent).toBeTrue()
  })
});
