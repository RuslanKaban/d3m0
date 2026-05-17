import { useState, useEffect } from 'react'
import styles from './AdminApplication.module.css'

const AdminApplication = () => {
    type Application = {
        id: number,
        address: string,
        contact: string,
        date: string,
        time: string,
        licenseSeria: string,
        licenseNumber: string,
        licenseDate: string,
        mark: string,
        model: string,
        typeOfPayment: string,
        status: string
    }

    const [applications, setApplications] = useState<Application[]>([])

    useEffect(() => {
        const getApplication = async () => {
            const token = localStorage.getItem('token')

            const response = await fetch('http://localhost:5000/api/application', {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    Authorization: token || ''
                }
            })

            const data = await response.json()
            setApplications(data)
        }
        getApplication()
    }, [])

    const handleChange = async (id: number, status: string) => {
        const token = localStorage.getItem('token')

        const response = await fetch(`http://localhost:5000/api/application/${id}/status`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json',
                Authorization: token || ''
            },
            body: JSON.stringify({
                status
            })
        })

        const data = await response.json()

        console.log(data)

        setApplications(applications.map((application) => {
            if (application.id === id) {
                return { ...application, status: status }
            }

            return application
        }))
    }
    return (
        <div className={styles.container}>
            <h1>Активные заявки</h1>

            <div className={styles.application}>
                {
                    applications.map((application) => (
                        <div key={application.id}>
                            <div>{application.address}</div>
                            <div>{application.contact}</div>
                            <div>{application.date}</div>
                            <div>{application.time}</div>
                            <div>{application.licenseSeria}</div>
                            <div>{application.licenseNumber}</div>
                            <div>{application.licenseDate}</div>
                            <div>{application.mark}</div>
                            <div>{application.model}</div>
                            <div>{application.typeOfPayment}</div>
                            <div>{application.status}
                                <select onChange={(e) => handleChange(application.id, e.target.value)}>
                                    <option>Отклонено</option>
                                    <option>В обработке</option>
                                    <option>Завершен</option>
                                </select>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default AdminApplication