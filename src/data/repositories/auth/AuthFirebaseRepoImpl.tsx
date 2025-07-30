import { AuthRepository } from "@domain/repositories/AuthRepository";

export class AuthFirebaseRepoImpl implements AuthRepository {
    async login(email: string, password: string): Promise<boolean> {
        try {
            console.log('Firebase login with', email, password);
            return true;
        } catch (e) {
            console.error('Firebase login error:', e);
            return false;
        }
    }
}