export class Inventory {
  ID_Inventory: number;
  ID_Medicines: number;
  Available_Quantity: number;
  Update_Date: Date;

  constructor(
    ID_Inventory: number,
    ID_Medicines: number,
    Available_Quantity: number,
    Update_Date: Date,
  ) {
    this.ID_Inventory = ID_Inventory;
    this.ID_Medicines = ID_Medicines;
    this.Available_Quantity = Available_Quantity;
    this.Update_Date = Update_Date;
  }
}