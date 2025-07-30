import { User } from "@domain/models/User";

export interface ProfileRepository{
    getProfile(id: string): Promise<User>
}