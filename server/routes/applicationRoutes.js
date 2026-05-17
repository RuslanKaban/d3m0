const express = require('express')
const router = express.Router()
const { Application } = require('../models')
const authMiddleware = require('../middleware/authMiddleware')

router.post('/', authMiddleware, async (req, res) => {
    const {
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
    } = req.body

    const userId = req.user.id
    try {
        console.log(req.body)
        console.log(req.user)
        await Application.create({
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
            userId,
        })
        res.status(201).json({ message: 'Application created' })
        console.log('created')
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.get('/my', authMiddleware, async (req, res) => {
    const userId = req.user.id

    try {
        const applications = await Application.findAll({
            where: {
                userId
            }
        })
        res.status(200).json(applications)
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.get('/', authMiddleware, async (req, res) => {
    const role = req.user.role

    if (role !== 'admin') {
        return res.status(403).json({ message: 'Ошибка прав доступа' })
    }
    try {
        const applications = await Application.findAll()
        res.status(200).json(applications)
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }

})

router.put('/:id/status', authMiddleware, async (req, res) => {
    const id = req.params.id
    const status = req.body.status
    const role = req.user.role

    if (role !== 'admin') {
        return res.status(403).json({ message: 'Ошибка прав доступа' })
    }

    try {
        const [updatedRows] = await Application.update(
            { status },
            {
                where: {
                    id
                }
            }

        )

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Заявка не найдена' })
        }
        res.status(200).json({ message: 'Status updated' })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router