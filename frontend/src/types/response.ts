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

export interface LoginResponseDto {
  token: string;
  phone: string;
  message: string;
}
