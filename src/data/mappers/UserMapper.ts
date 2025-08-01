import { FirebaseUserDTO } from "@data/dtos/user/FirebaseUserDTO";
import { RestUserDTO } from "@data/dtos/user/RestUserDTO";
import { UserModel } from "@domain/models/UserModel";

export class UserMapper {

  // ----------------- FIREBASE -----------------
  /**
   * Convert a FirebaseUserDTO into a UserModel.
   *
   * @param dto - Firebase DTO object
   * @returns UserModel - standardized domain model
   */
  static fromFirebaseDTO(dto: FirebaseUserDTO): UserModel {
    return {
      id: dto.id,
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
    };
  }

  /**
   * Convert a UserModel into a FirebaseUserDTO.
   *
   * @param domain - domain model object
   * @returns FirebaseUserDTO - DTO for Firebase operations
   */
  static toFirebaseDTO(domain: UserModel): FirebaseUserDTO {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email,
      phone: domain.phone,
    };
  }

  // ----------------- REST API -----------------

  /**
   * Convert a RestUserDTO into a UserModel.
   *
   * @param dto - REST DTO object
   * @returns UserModel - standardized domain model
   * @remarks
   * Note: Some REST APIs may use `username` instead of `name`.
   * Adjust mapping here if needed.
   */
  static fromRestDTO(dto: RestUserDTO): UserModel {
    return {
      id: dto.id,
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
    };
  }

  /**
   * Convert a UserModel into a RestUserDTO.
   *
   * @param domain - domain model object
   * @returns RestUserDTO - DTO for REST API operations
   * @remarks
   * Note: Some REST APIs may use `username` instead of `name`.
   * Adjust mapping here if needed.
   */
  static toRestDTO(domain: UserModel): RestUserDTO {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email,
      phone: domain.phone,
    };
  }
}
