import { Component, OnInit } from '@angular/core';
import { Istd } from '../../model/students';
import { StudentsServices } from '../../services/student.service';
import { SnackbarService } from '../../services/snack-bar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-students-table',
  templateUrl: './students-table.component.html',
  styleUrls: ['./students-table.component.scss']
})
export class StudentsTableComponent implements OnInit {
studentsArr :Array<Istd>=[]
  constructor(private _StudentsService :StudentsServices,
    private _snackBar : SnackbarService,
     private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
   this.getStudents()
  }

  getStudents(){
 this._StudentsService.fetchStudents()
    .subscribe({
      next : data => {
        this.studentsArr = data
      },
      error : err => {
        this._snackBar.openSnackBar(err)
      }
    })
  }

onRemove(id : string){
 let matConfig = new MatDialogConfig()
  matConfig.width ='350px';
  matConfig.disableClose = true;
  matConfig.data =`Are You sure, you want to remove todowith id ${id}`
  let matRef = this._matDialog.open (GetConfirmComponent, matConfig )
  matRef .afterClosed()
  .subscribe(res => {
if(res){

  this._StudentsService.removeStd(id)
.subscribe({
  next : res =>{
    this._snackBar.openSnackBar(res.msg)
  },
  error : err =>{
    this._snackBar.openSnackBar(err.msg)
  }
})
}
  })
  }
  
onStdEdit(std:Istd){
  console.log(std)
  this._StudentsService.editStdSub$.next(std)
}
}


