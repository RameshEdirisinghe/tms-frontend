import { Navigate } from 'react-router-dom'

const Protected = ({children, roles}) => {
    // const token = useSelector(s => s.auth.token)
    // console.log(roles)
    const token = true
    return token ? children : <Navigate to="/"/>
}

export default Protected