export interface CustomerModel {
    custId: number;
    custName: string;
    custAmount: number;
    custAddress: CustomerAddressModel;
}

export interface CustomerAddressModel {
    doorNumber: string;
    areaName: string;
    cityName: string;
}
