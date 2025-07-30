import { UserModel } from "@domain/models/UserModel";

export interface ProfileRepository{
    getProfile(id: string): Promise<UserModel>
}