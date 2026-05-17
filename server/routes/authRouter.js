const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { User } = require('../models/index.js')




router.post('/register', async (req, res) => {
    const {
        login,
        password,
        surname,
        name,
        middlename,
        phone,
        email,

    } = req.body

    try {
        const hashPassword = await bcrypt.hash(password, 10)
        await User.create(
            {
                login,
                password: hashPassword,
                surname,
                name,
                middlename,
                phone,
                email,

            })

        res.json({ message: 'User created' })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }
})

router.post('/login', async (req, res) => {
    const {
        login,
        password
    } = req.body
    try {
        const user = await User.findOne({
            where: {
                login,
            }
        })
        if (user === null) {
            return res.status(401).json({ message: 'Неверный логин или пароль' })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Неверный логин или пароль' })
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
            },
            'secret_key',
        )
        res.json({ message: 'Login success', token: token  })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }


})


module.exports = router
