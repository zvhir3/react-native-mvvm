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

    async register(username: string, email: string, phone: string, password: string): Promise<boolean> {
        try {
            console.log('Firebase register with', username, email, phone, password);
            return true;
        } catch (e) {
            console.error('Firebase register error:', e);
            return false;
        }
    }
}