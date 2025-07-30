import { User } from "@data/models/User";

export interface ProfileRepository{
    getProfile(id: string): Promise<User>
}