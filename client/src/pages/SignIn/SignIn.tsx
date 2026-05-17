import { useState } from 'react'
import { useNavigate} from 'react-router-dom'
import styles from './SignIn.module.css'


const SignIn = () => {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const response = await fetch('http://localhost:5000/api/auth/login', {
           
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body:  JSON.stringify({
                login,
                password,
            })
            
        })

        const data = await response.json()
        console.log(data)
        if(data.token){
           localStorage.setItem('token', data.token)
                    navigate('/createapplication')
        }


    }
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Войти</h1>


            <form onSubmit = {handleSubmit}>
                <input type="text" className={styles.form__input} placeholder='Логин' onChange = {(e) => setLogin(e.target.value)} required/>
                <input type="text" className={styles.form__input} placeholder='Пароль' onChange = {(e) => setPassword(e.target.value)} required/>

                <button type='submit'>Войти</button>
            </form>

        </div>
    )
}

export default SignIn