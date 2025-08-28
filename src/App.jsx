
import { useEffect } from 'react'
import './App.css'
import axios from 'axios'
import { SocialAPI } from './api/api'
import { useDispatch, useSelector } from 'react-redux'
import { getUsersAC, getUsersThunk } from './store/reducers/usersReducer'
import { Header } from './components/Header/Header'
import { Route, Routes } from 'react-router-dom'
import { UsersPage } from './pages/UsersPage/UsersPage'
import { HomePage } from './pages/HomePage/HomePage'



function App() {

  return (
    <>
  <Header />
    <Routes>
    <Route path='/' element ={<HomePage />} />
    <Route path='/users' element ={<UsersPage />} />
    </Routes>
    </>
  )
}

export default App
