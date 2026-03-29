import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WorkerRegistration {
    id: bigint;
    service: string;
    name: string;
    timestamp: bigint;
    phone: string;
}
export interface CustomerDemand {
    id: bigint;
    service: string;
    name: string;
    timestamp: bigint;
    details: string;
    phone: string;
}
export interface backendInterface {
    getAllDemands(): Promise<Array<CustomerDemand>>;
    getAllWorkers(): Promise<Array<WorkerRegistration>>;
    getTodayDemandCounts(): Promise<Array<[string, bigint]>>;
    registerWorker(name: string, phone: string, service: string): Promise<bigint>;
    submitDemand(name: string, phone: string, service: string, details: string): Promise<bigint>;
}
