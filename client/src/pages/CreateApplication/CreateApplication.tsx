import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import styles from './CreateApplication.module.css'
const CreateApplication = () => {

    const [address, setAddress] = useState('')
    const [contact, setContact] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [licenseSeria, setLicenseSeria] = useState('')
    const [licenseNumber, setLicenseNumber] = useState('')
    const [licenseDate, setLicenseDate] = useState('')
    const [mark, setMark] = useState('')
    const [model, setModel] = useState('')
    const [typeOfPayment, setTypeOfPayment] = useState('')

    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem('token')

        const response = await fetch('http://localhost:5000/api/application', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: token || ''
            },
            body: JSON.stringify({
                address,
                contact,
                date,
                time,
                licenseSeria,
                licenseNumber,
                licenseDate,
                mark,
                model,
                typeOfPayment,
  
            })
        })


        const data = await response.json()
        console.log(data,token)

        navigate('/myapplication')

    }
    return (
        <div className={styles.container}>
            <h1>Создать заявку</h1>

            <form className={styles.form} onSubmit={handleSubmit}>
                <input className={styles.form__input} type="text" placeholder='Адрес' onChange={(e) => setAddress(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Контактные данные' onChange={(e) => setContact(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Дата' onChange={(e) => setDate(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Время' onChange={(e) => setTime(e.target.value)} required />

                <h2>Водительское удостоверение</h2>
                <input className={styles.form__input} type="text" placeholder='Серия' onChange={(e) => setLicenseSeria(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Номер' onChange={(e) => setLicenseNumber(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Дата выдачи' onChange={(e) => setLicenseDate(e.target.value)} required />

                <h2>Машина</h2>
                <input className={styles.form__input} list='Marks' placeholder='Марка' onChange={(e) => setMark(e.target.value)} required />
                <datalist id='Marks'>
                    <option value="Toyota"></option>
                    <option value="BMW"></option>
                </datalist>
                <input className={styles.form__input} list='Models' placeholder='Модель' onChange={(e) => setModel(e.target.value)} required />
                <datalist id='Models'>
                    <option value="Mark 2"></option>
                    <option value="Corolla"></option>

                    <option value="X5"></option>
                    <option value="X4"></option>
                </datalist>

                <input list='typeOfPayment' placeholder='Тип оплаты' onChange={(e) => setTypeOfPayment(e.target.value)} required />
                <datalist id='typeOfPayment'>
                    <option value="Наличные"></option>
                    <option value="Безналичные"></option>
                </datalist>

                <button type='submit'>Создать</button>
            </form>
        </div>
    )
}

export default CreateApplication