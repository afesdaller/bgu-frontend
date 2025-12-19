export type PopUpTokenResponse = {
    isValide: boolean;
};

export type User = {
    id: string;
    name: string;
    email: string;
    role: Role[];
    avatar: string | undefined;
    emailVerified: boolean;
    isBanned: boolean;
    createdAt: Date | undefined;
    updatedAt: Date | undefined;
};

export type UserResponse = SuccessResponseType & {
    user: User;
};

export const Role = {
    USER: "USER",
    ADMIN: "ADMIN",
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export type SuccessResponseType = {
    typeResponse: "SUCCESS";
};
