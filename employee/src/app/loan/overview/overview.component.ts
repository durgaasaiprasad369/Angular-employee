import { HttpResponse } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { EmployeeDataService } from '../../employee-data.service';
import { SharedModule } from '../../shared/shared.module';
import { Location } from '@angular/common';
import { TransacationStatementComponent } from '../transacation-statement/transacation-statement.component';
import { TransactionfiltersComponent } from '../transactionfilters/transactionfilters.component';
import { TrnsactionsComponent } from '../trnsactions/trnsactions.component';
import { SalesreportComponent } from '../salesreport/salesreport.component';
import { AssurancedetailsComponent } from '../assurancedetails/assurancedetails.component';
import { CompanyDetailsComponent } from '../company-details/company-details.component';
import { BusinessProductComponent } from '../business-product/business-product.component';
import { CompanyAddressComponent } from '../company-address/company-address.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [SharedModule, CompanyAddressComponent, TransacationStatementComponent, TransactionfiltersComponent, TrnsactionsComponent, SalesreportComponent, AssurancedetailsComponent, CompanyDetailsComponent ,BusinessProductComponent],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css'
})
export class OverviewComponent {
  @Input() data: any;
  showOverviewData: boolean = true;
loanForm: any;
  createNew: boolean = true;
  //data: any = {};
  id: string | null = '';
  showLoanTaskboard: boolean = false;
 // showOverviewData: boolean = false;
  constructor(private employeeDataService: EmployeeDataService,
    private formBuilder: FormBuilder, private router: Router) {
  }
  ngOnInit() {
    this.id = new URLSearchParams(window.location.search).get('id');
    this.employeeDataService.getOverviewDeatils(this.id).subscribe((response) => {
      this.data = response.body;
    })
    this.createFromGroup();

  }
  onSubmit() {
    this.employeeDataService.saveLoanApplication(this.loanForm.value).subscribe((response: HttpResponse<any>) => {
    });

  }
  hideOverview(){
   this.showOverviewData = false;
  }
  showLoanData() {
    this.showOverviewData = !this.showOverviewData;
   // this.showLoanTaskboard = true;
    this.router.navigateByUrl('/loan');
   // this.location.replaceState('/loan');
  }
  

  createFromGroup() {
    this.loanForm = this.formBuilder.group({
      fname: [''],
      lname: [''],
      mailId: [''],
      mobile: [''],
      city: ['']
    });
  }
  ngOnDestroy() {

  }
}
