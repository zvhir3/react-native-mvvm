import { UserModel } from "@domain/models/UserModel";
import { ProfileRepository } from "@domain/repositories/ProfileRepository";

export class ProfileRestRepoImpl implements ProfileRepository {
    async getProfile(id: string): Promise<UserModel> {
        try {
            console.log('Rest api get profile with id: ', id);
            const user: UserModel = {
                id,
                name: 'Test User',
                email: 'test@example.com',
                phone: '123-456-7890',
            };
            return user;
        } catch (e) {
            console.error('Rest api get profile error:', e);
            throw e;
        }
    }
}