import { useState } from "react"
import { inputText, formStyle, labelError } from './styles/LoginPage.module.css'
import { useNavigate } from "react-router-dom"


export default function Login() {

    const auth = async () => {

        const response = await fetch('https://localhost:7142/api/Auth/login',
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })
        const responseData = await response.json()
        if (response.ok) {
            localStorage.token = responseData.data.token
            navigate("/order")
        } else {
            setfail(true)
        }
    }

    const navigate = useNavigate()
    const [fail, setfail] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    return (
        <div className={formStyle}>
            <input type="text" placeholder="Username" className={inputText} value={username} onChange={(e) => {
                setUsername(e.target.value)
                setfail(false)
            }}></input>
            <input type="password" placeholder="Password" className={inputText} value={password} onChange={(e) => {
                setPassword(e.target.value)
                setfail(false)
            }}></input>
            <button onClick={auth}>Login</button>
            {fail && <label className={labelError}>Credentials does not match!!!</label>}
        </div>)
}