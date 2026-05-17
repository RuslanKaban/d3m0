import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './SignUp.module.css'


const SignUp = () => {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [surname, setSurname] = useState('')
    const [name, setName] = useState('')
    const [middleName, setMiddleName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const navigate = useNavigate()
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        


       const response =  await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                login,
                password,
                surname,
                name,
                middlename: middleName,
                phone,
                email
            })
        })

        const data = await response.json()
        console.log(data)
        navigate('/signin')
    }
    
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Зарегистрироваться</h1>

            <form className={styles.form} onSubmit={handleSubmit}>
                <input className={styles.form__input} type="text" placeholder='Логин' onChange={(e) => setLogin(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Пароль' onChange={(e) => setPassword(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Фамилия' onChange={(e) => setSurname(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Имя' onChange={(e) => setName(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Отчество(при наличии)' onChange={(e) => setMiddleName(e.target.value)} />
                <input className={styles.form__input} type="text" placeholder='Номер телефона' onChange={(e) => setPhone(e.target.value)} required />
                <input className={styles.form__input} type="email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} required />

                <button type='submit' >Зарегистрироваться</button>
            </form>
        </div>
    )
}

export default SignUp