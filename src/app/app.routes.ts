import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { UnderConstructionComponent } from './under-construction/under-construction.component';
import { ErrorComponent } from './error/error.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TripComponent } from './trip/trip.component';

export const routes: Routes = [
    { path: "login", component: LoginComponent },
    { path: "", component: UnderConstructionComponent},
    { path: "rit-registratie", component: TripComponent},
    { path: "auto-uitleen", component: UnderConstructionComponent},
    { path: "privacybeleid", component: PrivacyPolicyComponent},
    { path: "verander-wachtwoord", component: UnderConstructionComponent},
    { path: "afdeling-statistieken", component: UnderConstructionComponent},
    { path: "admin/accounts", component: UnderConstructionComponent},
    { path: "admin/autos", component: UnderConstructionComponent},
    { path: "admin/afdelingen", component: UnderConstructionComponent},
    { path: "admin/jaarrapportage", component: UnderConstructionComponent},
    { path: "in-aanmaak", component: UnderConstructionComponent},
    { path: "**", component: ErrorComponent}
];
