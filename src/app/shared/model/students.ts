export interface Istd{
    studentId: string;
    fname: string;
    lname: string;
    email: string;
    contact: number;
   isActive : boolean

}
export interface IstdRes{
    msg : string;
    data : Istd
}

export interface Ires<T>{
    msg : string;
    data : T
}