export interface MobileValidationResponseDto {
  valid: boolean;
  number: string;
  localFormat: string;
  internationalFormat: string;
  countryPrefix: string;
  countryCode: string;
  countryName: string;
  location: string;
  carrier: string;
  lineType: string;
  message: string;
}

export interface CustomerLoginResponseDto {
  token: string;
  phone: string;
  message: string;
  role?: string;
}

export interface ManagerLoginResponseDto {
  token: string;
  username: string;
  message: string;
  role?: string;
}
