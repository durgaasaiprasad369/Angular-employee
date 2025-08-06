import { HttpResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { EmployeeDataService } from '../../employee-data.service';
import { SharedModule } from '../../shared/shared.module';
import { Location } from '@angular/common';
import { LoanApplicationComponent } from '../loan-application/loan-application.component';
import { OverviewComponent } from '../overview/overview.component';


@Component({
  selector: 'app-loan-task-board',
  standalone: true,
  imports: [SharedModule, OverviewComponent],
  templateUrl: './loan-task-board.component.html',
  styleUrl: './loan-task-board.component.css',
  
})
export class LoanTaskBoardComponent {
 displayedColumns: string[] | undefined;
  loanTaskBoardData: any;
  showOverviewData: boolean = false;
  id: any;

  constructor(private employeeDataService: EmployeeDataService, private dialog: MatDialog, private location: Location) {

  }

  ngOnInit() {
    this.displayedColumns = ['appId', 'customerName', 'mailId', 'mobile', 'city'];
    this.employeeDataService.getLoanTaskboardData().subscribe((response: HttpResponse<any>) => {
        this.loanTaskBoardData = response.body;
     })
    // this.loanTaskBoardData = [{
    //   "appId": [''],
    //   "customerName": [''],
    //   "mailId": [''],
    //   "mobile": [''],
    //   "city": ['']
    // }]
  }
  openDialog(data?: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    dialogConfig.disableClose = false;
    if (data) {
      dialogConfig.data = {
        data: data,
      };
    } else {
      dialogConfig.data = {
        id: '',
      };
    }


    this.dialog.open(LoanApplicationComponent, dialogConfig);
  }
  showOverview(id: any) {
    this.showOverviewData = true;
    this.id = id;
    console.log(id);
    this.location.replaceState('/loan/overview?id=' + this.id);
  
  }
  ngOnDestroy() {

  }
}
