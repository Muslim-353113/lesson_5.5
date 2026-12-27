import { LoginForm } from "../components/Login-Form/Login-Form"
import { RegisterForm } from "../components/Register-Form/Register-Form"
import { useAppSearchParams } from "../hooks/use-app-search-params"

export function Auth () {

    const {get} = useAppSearchParams()

    const page = get ('page') || 'login'

    const forms = {
        login: <LoginForm/>,
        register: <RegisterForm/>
    }

    return forms[page]
}