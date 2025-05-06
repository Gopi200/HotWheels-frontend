import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { UnderConstructionComponent } from "./under-construction/under-construction.component";
import { ErrorComponent } from "./error/error.component";
import { PrivacyPolicyComponent } from "./privacy-policy/privacy-policy.component";
import { DepartmentListComponent } from "./department-list/department-list.component";
import { AccountListComponent } from "./accountlist/accountlist.component";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { YearreportComponent } from "./yearreport/yearreport.component";
import { ChangingPasswordComponent } from "./changing-password/changing-password.component";
import { AccountcreationComponent } from "./accountcreation/accountcreation.component";

export const routes: Routes = [
	{ path: "login", component: LoginComponent },
	{ path: "", component: DashboardComponent },
	{ path: "rit-registratie", component: UnderConstructionComponent },
	{ path: "auto-uitleen", component: UnderConstructionComponent },
	{ path: "privacybeleid", component: PrivacyPolicyComponent },
	{ path: "verander-wachtwoord", component: ChangingPasswordComponent },
	{ path: "afdeling-statistieken", component: UnderConstructionComponent },
	{ path: "admin/accountlijst", component: AccountListComponent },
	{ path: "admin/accountlijst/admin/account-afdeling-aanmaken", component: AccountcreationComponent },
	{ path: "admin/autos", component: UnderConstructionComponent },
	{ path: "admin/afdelingen", component: DepartmentListComponent },
	{ path: "admin/jaarrapportage", component: YearreportComponent },
	{ path: "in-aanmaak", component: UnderConstructionComponent },
	{ path: "**", component: ErrorComponent }
];
