/**
 * DTO representing a Firebase user.
 */
export interface FirebaseUserDTO {
  id: string;
  name: string;
  email: string;
  phone: string;
}

/**
 * Mapper for converting between raw Firebase objects
 * or domain models and FirebaseUserDTO.
 */
export class FirebaseUserDTOMapper {
  /**
   * Convert raw Firebase user object → FirebaseUserDTO.
   *
   * @param user - Raw Firebase user (firebase.auth.UserCredential.user)
   * @returns FirebaseUserDTO - normalized DTO
   */
  static fromFirebase(user: any, extra?: { username?: string; phone?: string }): FirebaseUserDTO {
    return {
      id: user.uid,
      name: extra?.username ?? user.displayName ?? "",
      email: user.email ?? "",
      phone: extra?.phone ?? user.phoneNumber ?? "",
    };
  }

  /**
   * Convert a domain model → FirebaseUserDTO.
   *
   * @param domain - Domain UserModel object
   * @returns FirebaseUserDTO - DTO ready for Firebase storage
   */
  static fromDomain(domain: { id: string; name: string; email: string; phone: string }): FirebaseUserDTO {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email,
      phone: domain.phone,
    };
  }
}
