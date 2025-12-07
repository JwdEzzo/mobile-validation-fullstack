export interface UpdateCustomerRequestDto {
  fullName: string;
  address: string;
  phone: string;
  password?: string;
}

export interface CreateItemRequestDto {
  name: string;
  category: string;
  price: number;
}

export interface CreateOrderRequestDto {
  customerName: string;
  itemsNamesWithQuantity: Map<string, number>;
}

export interface SubmitOrderRequestDto {
  fullName: string;
  address: string;
  phone: string;
  password: string;
  itemsNamesWithQuantity: Record<string, number>;
}

export interface SubmitAnotherOrderRequestDto {
  password: string;
  itemsNamesWithQuantity: Record<string, number>;
}

export interface LoginRequestDto {
  phone: string;
  password: string;
}

export interface ManagerLoginRequestDto {
  username: string;
  password: string;
}
