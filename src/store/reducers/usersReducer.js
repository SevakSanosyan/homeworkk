import { SocialAPI } from "../../api/api"


//Action types
const GET_USERS = 'get-users'
const IS_FETTCHING = 'is-fettching'
const TOTAL_COUNT = 'total-count'
const  CHANGE_PAGE = 'change-page'
//initState
const initState = {
    totalCount : 0,
    users : [],
    isFettching : false,
    page : 1,
    // totalUsersCount
}
export const usersReducer = (state = initState, action) => {
    switch (action.type) {
        case GET_USERS :
            return {
                ...state, 
                users : action.payload
            }
        case IS_FETTCHING : 
            return {
                ...state,
                isFettching : action.payload
            }  
            
        case TOTAL_COUNT : 
            return {
                ...state,
                totalCount : action.payload
            }  
        case CHANGE_PAGE : 
            return {
                ...state,
                page : action.payload
            }   
            
    
        default:
            return state
    }
}
//Action creaters
export const getUsersAC = (data) => ({type :GET_USERS, payload : data })

const isFettchingAC = (bool) => ({type : IS_FETTCHING, payload : bool})
const totalCountAC = (totalCount) => ({type : TOTAL_COUNT, payload : totalCount})
export const changgePageAC = (page) => ({type : CHANGE_PAGE, payload : page})
// Thunk creaters
export const getUsersThunk = (page) => {
    return (dispatch, getState) => {
        // let page = getState().usersPage.page
        

        dispatch(isFettchingAC(true))
        SocialAPI.getUsers(page)
        .then((res) => {      
            dispatch(isFettchingAC(false))
          dispatch(getUsersAC(res.data.items))
            dispatch(totalCountAC(res.data.totalCount))
          
        })
    }
}