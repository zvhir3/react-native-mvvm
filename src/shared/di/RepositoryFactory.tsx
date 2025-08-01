// src/shared/di/RepositoryFactory.ts

import { AuthRepository } from '@domain/repositories/AuthRepository';
import { ProfileRepository } from '@domain/repositories/ProfileRepository';

import { AuthFirebaseRepoImpl } from '@data/repositories/auth/AuthFirebaseRepoImpl';
import { AuthRestRepoImpl } from '@data/repositories/auth/AuthRestRepoImpl';

import { ProfileFirebaseRepoImpl } from '@data/repositories/profile/ProfileFirebaseRepoImpl';
import { ProfileRestRepoImpl } from '@data/repositories/profile/ProfileRestRepoImpl';
import { ProfileLocalRepoImpl } from '@data/repositories/profile/ProfileLocalRepoImpl';

import { SourceConfig } from '@shared/config/source_config';
import { DataSourceType } from '@shared/enums/data_source';

export const RepositoryFactory = {
  getAuthRepository(): AuthRepository {
    switch (SourceConfig.auth) {
      case DataSourceType.Firebase:
        return new AuthFirebaseRepoImpl();
      case DataSourceType.Rest:
        return new AuthRestRepoImpl();
      default:
        throw new Error('Unsupported Auth data source');
    }
  },

  getProfileRepository(): ProfileRepository {
    switch (SourceConfig.profile) {
      case DataSourceType.Firebase:
        return new ProfileFirebaseRepoImpl();
      case DataSourceType.Rest:
        return new ProfileRestRepoImpl();
      case DataSourceType.Local:
        return new ProfileLocalRepoImpl();
      default:
        throw new Error('Unsupported Profile data source');
    }
  },
};
