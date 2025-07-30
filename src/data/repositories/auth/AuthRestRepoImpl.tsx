import { AuthRepository } from "@domain/repositories/AuthRepository";

export class AuthRestRepoImpl implements AuthRepository {
    async login(email: string, password: string): Promise<boolean> {
        try {
            console.log('REST login with', email, password);
            return true;
        } catch (e) {
            console.error('REST login error:', e);
            return false;
        }
    }

     async register(username: string, email: string, phone: string, password: string): Promise<boolean> {
        try {
            console.log('REST register with', username, email, phone, password);
            return true;
        } catch (e) {
            console.error('REST register error:', e);
            return false;
        }
    }
}