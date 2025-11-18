const request = require('supertest')
const mongoose = require('mongoose')
const app = require('../test_helper') // small express app export for tests
const Flight = require('../models/Flight')

describe('Flights API', ()=>{
  beforeAll(async ()=>{
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flightdb_test')
    await Flight.deleteMany({})
  })

  afterAll(async ()=>{
    await mongoose.connection.close()
  })

  test('GET /api/flights initially empty', async ()=>{
    const res = await request(app).get('/api/flights')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  test('POST /api/flights requires auth', async ()=>{
    const res = await request(app).post('/api/flights').send({flightNumber:'T1'})
    expect(res.statusCode).toBe(401)
  })
})
