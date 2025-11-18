require('dotenv').config()
const mongoose = require('mongoose')
const Flight = require('./models/Flight')
const User = require('./models/User')
const bcrypt = require('bcryptjs')

const data = [
  { flightNumber:'ET001', airline:'Ethiopian Airlines', origin:'ADD', destination:'LHR', departureTime:new Date('2025-12-01T08:00:00Z'), arrivalTime:new Date('2025-12-01T12:00:00Z'), status:'On Time' },
  { flightNumber:'BA123', airline:'British Airways', origin:'LHR', destination:'ADD', departureTime:new Date('2025-12-02T09:00:00Z'), arrivalTime:new Date('2025-12-02T13:00:00Z'), status:'Delayed' }
]

async function run(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flightdb')
  await Flight.deleteMany({})
  await Flight.insertMany(data)
  // create admin user
  const existing = await User.findOne({email:'admin@local'})
  if(!existing){
    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash('Admin123!', salt)
    const u = new User({ email: 'admin@local', passwordHash, role: 'admin' })
    await u.save()
    console.log('Created admin user: admin@local / Admin123!')
  }
  console.log('Seeded', data.length)
  process.exit(0)
}
run().catch(e=>{ console.error(e); process.exit(1) })
