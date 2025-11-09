
export interface SolarSiteData {
  voltage: number;
  current: number;
  temperature: number;
  power: number;
  credits: number;
}

export interface TreeSiteData {
  soilMoisture: number;
  co2: number;
  temperature: number;
  humidity: number;
  credits: number;
}

export enum TransactionType {
  EARNED_SOLAR = 'EARNED_SOLAR',
  EARNED_CARBON = 'EARNED_CARBON',
  TRANSFER = 'TRANSFER',
  REDEEM = 'REDEEM',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  timestamp: Date;
}

export interface UserData {
  id: string;
  name: string;
  solarCredits: number;
  carbonCredits: number;
  transactions: Transaction[];
}

export enum SiteType {
  SOLAR = 'SOLAR',
  TREE = 'TREE',
}
