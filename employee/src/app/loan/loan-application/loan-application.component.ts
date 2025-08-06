import { HttpResponse } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { EmployeeDataService } from '../../employee-data.service';
import { SharedModule } from '../../shared/shared.module';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan-application',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './loan-application.component.html',
  styleUrl: './loan-application.component.css'
})
export class LoanApplicationComponent {
 loanForm: any;
  createNew: boolean = true;
  constructor(private employeeDataService: EmployeeDataService, private dialogRef: MatDialogRef<LoanApplicationComponent>,
    private formBuilder: FormBuilder, @Inject(MAT_DIALOG_DATA) public data: any, private router: Router) {
  }
  ngOnInit() {

    this.createFromGroup();

  }
  onSubmit() {
    this.employeeDataService.saveLoanApplication(this.loanForm.value).subscribe((response: HttpResponse<any>) => {
      if (response && response.status == 200) {

      }
      this.close();

    });

  }

  close() {
    const appIframe = document.querySelector('.cdk-overlay-container');
    if (appIframe) {
      appIframe.remove();
    }
    this.dialogRef.close();
    this.loanForm.reset();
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
