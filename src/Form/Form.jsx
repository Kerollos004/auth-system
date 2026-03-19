import React, { useEffect, useState } from 'react'
import "./form.css"
import { auth , provider } from "../js/firebase-config"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import Alert from '@mui/material/Alert';
export default function Form() {
    //states
    const [title, setTitle] = useState("login")
    const [btn, setBtn] = useState("login")
    const [user, setUser] = useState({ name: "", email: "", password: "" })
    const [inpType, setInpType] = useState("password")
    const [icon, setIcon] = useState("bi bi-lock")
    const [currentMode, setCurrentMode] = useState("login")
    const[alert , setAlert] = useState(false)
    const [alertText, setAlertText] = useState("")
    const [alertType , setAlertType] = useState("") 
    // functions
    const handleType = () => {
        if (inpType === "password") {
            setInpType("text")
            setIcon("bi bi-unlock")
        }
        else {
            setInpType("password")
            setIcon("bi bi-lock")
        }
    }
    const handleMode = (e) => {
        e.preventDefault()
        if (currentMode == "login") {
            setCurrentMode("create account")
            setTitle("sign up")
            setBtn("sign up")
        }
        else {
            setCurrentMode("login")
            setTitle("login")
            setBtn("login")
        }
    }
    //fire base functions
    const createAccount = async (e) => {
        e.preventDefault()
        try {
            await createUserWithEmailAndPassword(auth, user.email, user.password)
            setAlertText("account created successfully")
            setAlertType("success")
        }
        catch (err) {
            console.log(err.message)
            setAlertText("this username is in use")
            setAlertType("error")
        }
        finally {
            setUser({ name: "", email: "", password: "" })
            setAlert(true)
        }
    }

    const login = async (e) => {
    e.preventDefault()
    try {
        await signInWithEmailAndPassword(auth, user.email, user.password)
        setAlertText("logged in successfully")
        setAlertType("success")
    }
    catch (err) {
        console.log(err.message)
        setAlertText("invaild name or password")
        setAlertType("error")
    }
    finally {
        setAlert(true)
    }
    }

    const googleLog = async (e) => {
        e.preventDefault()
        try{
            await signInWithPopup(auth, provider)
            setAlertText("logged in successfully")
            setAlertType("success")
    }
        catch (err){
            console.log(err)
            setAlertText(err.message)
            setAlertType("error")
        }
        finally {
            setAlert(true)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        currentMode === "login" ? login(e) : createAccount(e)
    }
    //useeffect
    useEffect(() => {
        const timeOut = setTimeout(() => {
            setAlert(false)
        }, 2000);

        return ()=>{ clearTimeout(timeOut) }
    } , [alert])
    return (
    <>
    <form action="">
        <h3 className='text-amber-600'>{title}</h3>
        <div className={currentMode=="login" ? "input active":"input"} >
            <label htmlFor="name">name</label>
            <input value={user.name} onChange={(e)=>{setUser({...user , name:e.target.value})}} type="text" placeholder='username' />
            <i className="bi bi-person"></i>
        </div>
        <div className="input">
            <label htmlFor="email">email</label>
            <input value={user.email} onChange={(e)=>{setUser({...user , email:e.target.value})}} type="email" placeholder='user@mail.com' />
            <i className="bi bi-envelope"></i>
        </div>
        <div className="input">
            <label htmlFor="password">password</label>
            <input value={user.password} onChange={(e)=>{setUser({...user , password:e.target.value})}} type={inpType} placeholder='password' />
            <i onClick={handleType} className={icon}></i>
        </div>
        <a href='#' className='btn' onClick={handleSubmit}> {btn} </a>
        <a href='#' onClick={googleLog} className={currentMode=="login"?"btn":" btn active"}> <i className="bi bi-google"></i> login with google </a>
        <div className="other">
            <p>{ currentMode == "login" ? "don,t have an account ?" : "already have an account ?" }</p>
            <a onClick={handleMode} href="#" >{ currentMode =="login"?"sign up":"login"}</a>
        </div>
    </form>
        <Alert className={alert?'alert active':"alert"} severity={alertType}>{ alertText}</Alert>
    </>
)
}

