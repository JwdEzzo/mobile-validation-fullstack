export interface Customer {
  id: string;
  fullName: string;
  address: string;
  phone: string;
  countryCode: string;
  countryName: string;
  carrier: string;
}

export interface Item {
  id: string;
  name: string;
  category: string;
  price: number;
}

export interface Order {
  id: string;
  customer: Customer;
  customerName: string;
  itemsWithQuantities: Map<string, number>;
  totalPrice: number;
}
