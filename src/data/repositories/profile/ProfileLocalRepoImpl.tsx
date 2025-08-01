import { UserModel } from "@domain/models/UserModel";
import { ProfileRepository } from "@domain/repositories/ProfileRepository";
import { AuthStorage } from "@shared/helpers/AuthStorage";

export class ProfileLocalRepoImpl implements ProfileRepository {
  async getProfile(id: string): Promise<UserModel> {
    try {
      console.log('Getting local profile for id:', id);
      const user = await AuthStorage.getUser();

      if (!user || user.id !== id) {
        throw new Error('User not found or ID mismatch in local storage');
      }

      return user;
    } catch (e) {
      console.error('ProfileLocalRepoImpl error:', e);
      throw e;
    }
  }
}
