// src/data/repositories/profile/ProfileFirebaseRepoImpl.ts
import { UserModel } from '@domain/models/UserModel';
import { ProfileRepository } from '@domain/repositories/ProfileRepository';
import { db } from '@shared/config/firebase_config';
import { doc, getDoc } from 'firebase/firestore';

export class ProfileFirebaseRepoImpl implements ProfileRepository {
  async getProfile(id: string): Promise<UserModel> {
    try {
      const userDocRef = doc(db, 'users', id);
      const userSnapshot = await getDoc(userDocRef);

      if (!userSnapshot.exists()) {
        throw new Error(`User with id ${id} not found`);
      }

      const data = userSnapshot.data();

      const user: UserModel = {
        id,
        name: data.username ?? '', 
        email: data.email ?? '',
        phone: data.phone ?? '',
      };

      return user;
    } catch (e) {
      console.error('Firebase getProfile error:', e);
      throw e;
    }
  }
}
