import { AuthRepository } from "@domain/repositories/AuthRepository";

/**
 * REST API implementation of AuthRepository.
 *
 * Handles authentication (login/register) via REST API requests.
 * This is a placeholder implementation; replace console logs with
 * actual HTTP client calls (e.g., Axios, Fetch).
 */
export class AuthRestRepoImpl implements AuthRepository {
  /**
   * Log in a user with REST API.
   *
   * @param email - User email
   * @param password - User password
   * @returns Promise<boolean> - true if login succeeds, false otherwise
   */
  async login(email: string, password: string): Promise<boolean> {
    try {
      // Replace with actual REST API call
      console.log("REST login with", email, password);
      return true;
    } catch (e) {
      console.error("REST login error:", e);
      return false;
    }
  }

  /**
   * Register a new user with REST API.
   *
   * @param username - Chosen username
   * @param email - User email
   * @param phone - User phone number
   * @param password - User password
   * @returns Promise<boolean> - true if registration succeeds, false otherwise
   */
  async register(username: string, email: string, phone: string, password: string): Promise<boolean> {
    try {
      // Replace with actual REST API call
      console.log("REST register with", username, email, phone, password);
      return true;
    } catch (e) {
      console.error("REST register error:", e);
      return false;
    }
  }
}
