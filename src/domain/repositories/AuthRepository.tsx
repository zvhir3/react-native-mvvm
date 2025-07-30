export interface AuthRepository {
    login(email: string, password: string) : Promise<boolean>
    register(username: string, email: string, phone: string, password: string) : Promise<boolean>
}