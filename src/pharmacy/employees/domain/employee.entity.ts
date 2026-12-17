
export class employees{
  
    ID_employee:number;
    name:string;
    last_name:string;
    post:string;
    phone:string;
    email:string;

    constructor(
      ID_employee:number,
      name:string,
      last_name:string,
      post:string,
      phone:string,
      email:string
    ) {
    this.ID_employee = ID_employee;
    this.name = name;
    this.last_name = last_name;
    this.post = post;
    this.phone = phone;
    this.email = email;
  }
}
//export default Empleado;