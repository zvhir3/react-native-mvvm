/**
 * DTO representing a REST API user.
 */
export interface RestUserDTO {
  id: string;
  name: string;
  email: string;
  phone: string;
}

/**
 * Mapper for converting between raw Firebase objects
 * or domain models and RestUserDTO.
 */
export class RestUserDTOMapper {
  /**
   * Convert raw Firebase user object → RestUserDTO.
   *
   * @param user - Raw Firebase user (firebase.auth.UserCredential.user)
   * @returns RestUserDTO - normalized DTO
   */
  static fromFirebase(user: any, extra?: { username?: string; phone?: string }): RestUserDTO {
    return {
      id: user.uid,
      name: extra?.username ?? user.displayName ?? "",
      email: user.email ?? "",
      phone: extra?.phone ?? user.phoneNumber ?? "",
    };
  }

  /**
   * Convert a domain model → RestUserDTO.
   *
   * @param domain - Domain UserModel object
   * @returns RestUserDTO - DTO ready for REST API payloads
   */
  static fromDomain(domain: { id: string; name: string; email: string; phone: string }): RestUserDTO {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email,
      phone: domain.phone,
    };
  }
}
