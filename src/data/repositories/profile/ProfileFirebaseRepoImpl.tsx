import { User } from "@domain/models/User";
import { AuthRepository } from "@domain/repositories/AuthRepository";
import { ProfileRepository } from "@domain/repositories/ProfileRepository";

export class ProfileFirebaseRepoImpl implements ProfileRepository {
    async getProfile(id: string): Promise<User> {
        try {
            console.log('Firebase get profile with id: ', id);
            const user: User = {
                id,
                name: 'Test User',
                email: 'test@example.com',
                phone: '123-456-7890',
            };
            return user;
        } catch (e) {
            console.error('Firebase get profile error:', e);
            throw e;
        }
    }
}