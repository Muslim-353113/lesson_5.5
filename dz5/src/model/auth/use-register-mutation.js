import {useMutation} from '@tanstack/react-query'
import { authService } from '../../service/auth-service'
import { AxiosError } from 'axios'

export function useLoginMutation() {
    const RegisterMutation = useMutation({
        mutationFn: authService.register,
        onSuccess(responseData){
            if (responseData?. accessToken) {
                RegisterStorage.setItem('token', responseData.accessToken)
            }
            navigate('/${routeConfig.catalog}')
        },
        onError(){
            if (error instanceof AxiosError){ 
                alert(error.response.data.message)
            }
        }
    })

    const handleLogin = (values) => {
        RegisterMutation.mutate(values)
    }
    return {
        isPending: RegisterMutation.isPending
    }
}