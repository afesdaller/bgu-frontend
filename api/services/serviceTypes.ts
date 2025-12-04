export type PopUpTokenResponse = {
    isValide: boolean;
};

export type User = {
    id: string;
    name: string;
    email: string;
    role: Role[];
    emailVerified: boolean;
    createdAt: string;
};

export type UserResponse = SuccessResponseType & {
    user: User;
};

export enum Role {
    USER,
    ADMIN,
}

export type SuccessResponseType = {
    typeResponse: "SUCCESS";
};
