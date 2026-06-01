import { Component, OnInit, ViewChild } from '@angular/core';
import { StudentsServices } from '../../services/student.service';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../services/snack-bar.service';
import { Istd } from '../../model/students';

@Component({
  selector: 'app-students-form',
  templateUrl: './students-form.component.html',
  styleUrls: ['./students-form.component.scss']
})
export class StudentsFormComponent implements OnInit {
isInEditMode : boolean = false;
editStd !: Istd

@ViewChild('stdForm') stdForm !: NgForm
  constructor(private _StudentService : StudentsServices,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.onstdPatch()
  }

onStudentSubmit(){
if(this.stdForm.valid){
  let stdObj : Istd ={
...this.stdForm.value,
studentId :Date.now().toString()
  } 
 this._StudentService.createStudent(stdObj)
 .subscribe({
  next : data =>{
this._snackBar.openSnackBar(data.msg)
this.stdForm.reset()
  },
  error : err =>{
    this._snackBar.openSnackBar(err.msg)
  }
 })
  
}
}

onstdPatch(){
  //deta ko patch in form

  this._StudentService.editStdSub$.subscribe({
    next : data =>{
      this.editStd = data
      console.log(data)
      this.isInEditMode =true
      this.stdForm.form.patchValue(data)
    }
  })
}

onUpdate(){
  if(this.stdForm.valid){
    let UPDATED_OBJ: Istd={
      ...this.stdForm.value,
      studentId: this.editStd.studentId

    }
    console.log(UPDATED_OBJ);
    this._StudentService.updatedStd(UPDATED_OBJ)
    .subscribe({
      next : res =>{
     this._snackBar.openSnackBar(res.msg)
      },
      error : err => {
         this._snackBar.openSnackBar(err.msg)
      }
    })
  }
}

}

