const request = require('supertest');
const app = require('../../server');

describe('Prescriptions API', () => {
  let token;

  beforeAll(async () => {
    const email = `presc_${Date.now()}@example.com`;
    const password = 'Password123!';
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ email, password, firstName: 'Alice', lastName: 'Smith' });
    token = registerRes.body.token;
  });

  it('creates, reads, updates, and deletes a prescription', async () => {
    const createRes = await request(app)
      .post('/api/prescriptions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        diagnosis: 'Hypertension',
        medications: [{ name: 'Drug A', dosage: '5mg', frequency: '1/day', duration: '14d' }]
      });
    expect(createRes.status).toBe(201);
    const id = createRes.body.data._id;

    const getRes = await request(app)
      .get(`/api/prescriptions/${id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(getRes.status).toBe(200);

    const updateRes = await request(app)
      .put(`/api/prescriptions/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ instructions: 'Take with food' });
    expect(updateRes.status).toBe(200);

    const deleteRes = await request(app)
      .delete(`/api/prescriptions/${id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);
  });
});



