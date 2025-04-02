import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { AccountListDataSource } from '../accountlist-data-source';
import { UserService } from '../user.service';

@Component({
    selector: 'accountlist',
    imports: [MatTableModule, MatPaginatorModule],
    templateUrl: './accountlist.component.html',
    styleUrl: './accountlist.component.scss'
})
export class AccountListComponent implements OnInit, AfterViewInit {

    protected displayedColumns = ["licencePlate", "carType", "location", "startDate", "endDate", "status"];
    protected dataSource!: AccountListDataSource;
    protected defaultPageSize = 10;
    protected accountAmount!: number;

    @ViewChild(MatPaginator) private paginator!: MatPaginator;

    public constructor(private userService: UserService) {
    }

    public async ngOnInit(): Promise<void> {
        this.dataSource = new AccountListDataSource(this.userService);
        this.accountAmount = await this.userService.getAccountAmount();
        this.dataSource.loadCars(0, this.defaultPageSize);
    }

    public ngAfterViewInit(): void {
        this.paginator.page.subscribe(() => { this.dataSource.loadCars(this.paginator.pageIndex, this.paginator.pageSize); });
    }

}

