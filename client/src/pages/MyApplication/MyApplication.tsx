import { useState, useEffect } from 'react'
import styles from './MyApplication.module.css'

const MyApplication = () => {
    type Application = {
        id: number,
        address: string,
        date: string,
        time: string,
        mark: string,
        model: string,
        status: string,
    }
    const [applications, setApplications] = useState<Application[]>([])



    useEffect(() => {

        const getApplications = async () => {

            const token = localStorage.getItem('token')
            const response = await fetch('http://localhost:5000/api/application/my', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token || ''
                },
            })

            const data = await response.json()

            setApplications(data)
        }
        getApplications()
    }, [])


    return (
        <div className={styles.container}>
            <h1>Ваши заявки</h1>

            <div className={styles.application}>
                {
                    applications.map((application) => (
                        <div key={application.id}>
                            <div>{application.address}</div>
                            <div>{application.date}</div>
                            <div>{application.time}</div>
                            <div>{application.mark}</div>
                            <div>{application.model}</div>
                            <div>{application.status}</div>

                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default MyApplication 