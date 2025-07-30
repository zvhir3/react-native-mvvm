import { RepositoryFactory } from "@di/RepositoryFactory"
import { useState } from "react"

const authRepo = RepositoryFactory.getAuthRepository();

const useRegisterViewModel = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const register = async () => {
        setLoading(true)
        setError('');
        setSuccess(false);

        try {
            const result = await authRepo.register(username, email, phone, password)
            if (result) {
                setSuccess(true);
            } else {
                setError('Registration failed');
            }
            setLoading(false)
        } catch (e) {
            setError('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return {
        username,
        email,
        phone,
        password,
        confirmPassword,
        loading,
        error,
        success,
        register,
        setUsername,
        setEmail,
        setPhone,
        setPassword,
        setConfirmPassword,
        setLoading,
        setError,
        setSuccess
    }
}

export default useRegisterViewModel