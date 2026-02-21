import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type MilestoneId = bigint;
export type UserId = bigint;
export interface backendInterface {
    addUser(name: string): Promise<UserId>;
    checkMilestoneCompletion(userId: UserId, milestoneId: MilestoneId): Promise<boolean>;
    claimAdmin(): Promise<void>;
    completeMilestone(userId: UserId, milestoneId: MilestoneId): Promise<boolean>;
    getAdminPrincipal(): Promise<Principal | null>;
    getSubscriberCount(): Promise<bigint>;
    subscribe(): Promise<bigint>;
    updateSubscriberCount(newCount: bigint): Promise<void>;
}
