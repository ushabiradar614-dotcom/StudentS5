import { Injectable } from "@angular/core";
// import { Ires,Istd} from "../model/student";
import { Observable ,of, Subject} from "rxjs";
import { Ires, Istd } from "../model/students";

@Injectable({
    providedIn:'root'
})
export class StudentsServices{
studentsArr:Array<Istd> = [
  {
    studentId: 's101',
    fname: 'Rahul',
    lname: 'Sharma',
    email: 'rahul@gmail.com',
    contact: 9876543210,
    isActive : true
  },
  {
    studentId: 's102',
    fname: 'Priya',
    lname: 'Patil',
    email: 'priya@gmail.com',
    contact: 9876543211,
    isActive : false

  },
  {
    studentId: 's103',
    fname: 'Amit',
    lname: 'Verma',
    email: 'amit@gmail.com',
    contact: 9876543212,
    isActive : true

  },
  {
    studentId: 's104',
    fname: 'Sneha',
    lname: 'Kulkarni',
    email: 'sneha@gmail.com',
    contact: 9876543213,
    isActive : false

  },
  {
    studentId: 's105',
    fname: 'Rohit',
    lname: 'Jadhav',
    email: 'rohit@gmail.com',
    contact: 9876543214,
    isActive : true

  }
];
  editStdSub$  : Subject<Istd>=new Subject<Istd>()

constructor(){}
   //fetch student 
fetchStudents(): Observable<Istd[]>{
return of(this.studentsArr)

}
   //fetch student byid

//create student
createStudent(student : Istd):Observable<Ires<Istd>>{
  //API call to add student to db
  this.studentsArr.push(student)
return of ({
  msg : `The student with id ${student.studentId} added successfully !!!!`,
  data : student
})
}
//update student

//remove student
removeStd(id :string):Observable<Ires<Istd>>{
let GET_INDEX = this.studentsArr.findIndex(s => s.studentId ===id)
 let removeStd=this.studentsArr.splice(GET_INDEX,1)
return of({
  msg : `The students with id ${id} removed Successfully !!!!`,
  data: removeStd[0]
})
}

 updatedStd(updatedObj : Istd):Observable<Ires<Istd>>{
let  GET_INDEX = this.studentsArr.findIndex(s => s.studentId=== updatedObj.studentId)
this.studentsArr[GET_INDEX]=updatedObj

return of({
  msg : `The student item with id ${updatedObj.studentId} is updated Successfully !!!`,
  data : updatedObj
})
  }
}