import { Routes,RouterModule } from '@angular/router';
import { FilterDataComponent } from './filter-data/filter-data.component';
import { TaskBoardComponent } from './task-board/task-board.component';
import { EmployeeDataComponent } from './employee-data/employee-data.component';
import { LoanTaskBoardComponent } from './loan/loan-task-board/loan-task-board.component';
import { OverviewComponent } from './loan/overview/overview.component';
import { BusinessProductComponent } from './loan/business-product/business-product.component';
import { CompanyDetailsComponent } from './loan/company-details/company-details.component';
import { CompanyAddressComponent } from './loan/company-address/company-address.component';
import { AssurancedetailsComponent } from './loan/assurancedetails/assurancedetails.component';
import { ViewEmployeesComponent } from './view-employees/view-employees.component';

export const routes: Routes = [
  { path: '', component: ViewEmployeesComponent },
  { path: 'employee', component: EmployeeDataComponent },
  { path: 'taskboard', component: TaskBoardComponent },
  { path: 'filterdata', component: FilterDataComponent },
  {
    path: 'loan', component: LoanTaskBoardComponent, 
    children: [
      {
        path: 'overview',
        component: OverviewComponent
      },
      {
        path: 'business-product',
        component: BusinessProductComponent
      },
      {
        path: 'company-details',
        component: CompanyDetailsComponent
      },
      {
        path: 'company-address',
        component: CompanyAddressComponent
      },
      {
        path: 'assurancedetails',
        component: AssurancedetailsComponent
      }
    ]
  },
];
