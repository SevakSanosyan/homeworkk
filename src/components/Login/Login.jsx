import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { LoginThunk } from '../../store/reducers/authReducer'


export const Login = () => {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(LoginThunk({email :  '', password : ''}))
    }, [])
  return (
    <div>Login</div>
  )
}

