import { SocialAPI } from "../../api/api";

//Action type
const LOGIN = 'login'

const initState = {
    userId : null
}


const authReducer = (state = initState, action) => {
    switch (action.type) {
        case LOGIN:
            return {
                ...state,
                userId : action.payload
            }
            ;
    
        default:
        return state    
        ;
    }
}

//Action creater

const LoginAC = (userId) => ({type : LOGIN, payload : userId})

//Thunk creater

export const LoginThunk = (body) => {
    return (dispatch) => {
        SocialAPI.Login()
        .then((res) => {
           dispatch(LoginAC(res.data.data.userId)) 
        })
    }
}