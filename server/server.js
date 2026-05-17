const express = require('express')
const cors = require('cors')
const { sequelize, User } = require('./models')
const router = require('./routes/authRouter.js')
const applicationRouter = require('./routes/applicationRoutes.js')
const bcrypt = require('bcryptjs')

const app = express()

const PORT = 5000

app.use(cors())
app.use(express.json())
app.use('/api/auth', router)
app.use('/api/application', applicationRouter)

app.get('/', (req, res) => {
  res.json({ message: 'yes' })
})

sequelize.authenticate()


  .then(() => sequelize.sync())

  .then(async () => {
    const admin = await User.findOne({
      where: {
        login: 'avto2024',
      }
    })

    if (!admin) {
      const hashPassword = await bcrypt.hash('poehali', 10)

      await User.create({
        login: 'avto2024',
        password: hashPassword,
        surname: 'Admin',
        name: 'Admin',
        phone: '00000000000',
        email: 'admin@mail.ru',
        role: 'admin'
      })
    }
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`backend is running on port: ${PORT}`)
    })
  })
  .catch((error) => {
    console.log(error)
  })


