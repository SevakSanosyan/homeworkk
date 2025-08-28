import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { UserCard } from '../../components/UserCard/UserCard'
import { changgePageAC, getUsersThunk } from '../../store/reducers/usersReducer'

export const UsersPage = () => {
const {users, isFettching, page, totalCount} = useSelector((state) => state.usersPage)
  const dispatch = useDispatch()

    console.log(totalCount);
    let pages = []
const totalPageCount = Math.ceil(27599 / 100)

    for(let i = 1; i <= totalPageCount; i++) {
        pages.push(i)
    }

  useEffect(() => {
    console.log(users);
    
    dispatch(getUsersThunk(page))
  }, [page])

  
  return (
    <>
   

    <div>
    {
        users.map((user)=> {
            return <UserCard key={user.id} user={user} />
        })

    }
    </div>
    {
        pages.map((p) => <button key={p} onClick={() => dispatch(changgePageAC(p))}>{p}</button>)
    }
  </>
  )
}

