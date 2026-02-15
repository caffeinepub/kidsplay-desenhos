import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ThumbnailPath = string;
export interface Profile {
    isPremium: boolean;
    name: string;
}
export type VideoUrl = string;
export interface Cartoon {
    title: string;
    description: string;
    thumbnailPath: ThumbnailPath;
    category: string;
    isPremiumExclusiveContent: boolean;
    videoUrl: VideoUrl;
}
export enum SubscriptionType {
    monthly = "monthly",
    yearly = "yearly"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCartoon(title: string, description: string, thumbnailPath: ThumbnailPath, videoUrl: VideoUrl, category: string, isPremiumExclusiveContent: boolean): Promise<string>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProfile(name: string): Promise<void>;
    downgradeFromPremium(): Promise<Profile>;
    favoriteCartoon(cartoonId: string): Promise<void>;
    getAllCartoons(): Promise<Array<[string, Cartoon]>>;
    getCallerUserProfile(): Promise<Profile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCartoon(id: string): Promise<Cartoon>;
    getFavoriteCartoons(): Promise<Array<Cartoon>>;
    getFreeCartoons(): Promise<Array<Cartoon>>;
    getPremiumCartoons(): Promise<Array<Cartoon>>;
    getUserProfile(user: Principal): Promise<Profile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeCartoon(id: string): Promise<void>;
    saveCallerUserProfile(profile: Profile): Promise<void>;
    unfavoriteCartoon(cartoonId: string): Promise<void>;
    updateCartoon(id: string, title: string, description: string, thumbnailPath: ThumbnailPath, videoUrl: VideoUrl, category: string, isPremiumExclusiveContent: boolean): Promise<void>;
    updateProfile(name: string): Promise<Profile>;
    upgradeToPremium(_subscriptionType: SubscriptionType): Promise<Profile>;
}
