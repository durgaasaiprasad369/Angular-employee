import { HttpResponse } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { EmployeeDataService } from '../employee-data.service';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css'
})
export class AddEmployeeComponent {
  employeeForm: any;
  createNew: boolean = true;
  constructor(private employeeDataService: EmployeeDataService, private dialogRef: MatDialogRef<AddEmployeeComponent>,
    private formBuilder: FormBuilder, @Inject(MAT_DIALOG_DATA) public data: any) {
  }
  ngOnInit() {
    if (this.data && this.data.data) {
      this.createFromGroup();
      this.employeeForm.patchValue(this.data.data);
    } else {
      this.createFromGroup();
    }
  }
  onSubmit() {
    this.createNew = false;
    this.employeeDataService.saveEmployee(this.employeeForm.value).subscribe((response: HttpResponse<any>) => {
    });
    this.close();

  }

  close() {
    const appIframe = document.querySelector('.cdk-overlay-container');
    if (appIframe) {
      appIframe.remove();
    }
    this.dialogRef.close();
  }

  createFromGroup() {
    this.employeeForm = this.formBuilder.group({
      fname: [''],
      id: [''],
      lname: [''],
      fullname: [''],
      dept: [''],
      age: [''],
     // mobile: [''],
      salary: [''],
      empCode: [''],
    });
  }
  ngOnDestroy() {

  }
}
