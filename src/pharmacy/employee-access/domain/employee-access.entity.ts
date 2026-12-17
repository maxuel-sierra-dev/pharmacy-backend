export class employeeAccessEntity {
  ID_code: number;
  User_ID: number;
  code: string;
  generation_date: Date;
  expiration_date: Date;
  used: boolean;

  constructor(
    ID_code: number,
    User_ID: number,
    code: string,
    generation_date: Date,
    expiration_date: Date,
    used: boolean,
  ) {
    this.ID_code = ID_code;
    this.User_ID = User_ID;
    this.code = code;
    this.generation_date = generation_date;
    this.expiration_date = expiration_date;
    this.used = used;
  }
}