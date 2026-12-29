import {useMutation} from '@tanstack/react-query'
import { authService } from '../../service/auth-service'
import { useNavigate } from 'react-router-dom'
import { useSession } from '../../hooks/use-session'

export function useLoginMutation() {
    const navigate = useNavigate()
    const setAuthenticate = useSession((state) => state.setAuthenticate)

    const loginMutation = useMutation({
        mutationFn: authService.login,
        onSuccess(responseData){
            if (responseData?. accessToken) {
                localStorage.setItem('token', responseData.accessToken)
            }
            navigate('/${routeConfig.catalog}')
            setAuthenticate(true)
        },
        onError(){
            alert('Login Failed')
        }
    })

    const handleLogin = (values) => {
        loginMutation.mutate(values)
    }
    return {
        isPending: loginMutation.isPending
    }
}