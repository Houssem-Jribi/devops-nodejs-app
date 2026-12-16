const request = require('supertest');
const app = require('../src/server');

describe('API Tests', () => {

    test('GET /api/status should return success', async () => {

        const response = await request(app).get('/api/status');

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            status: 'success',
            message: 'API is running',
            environment: 'development'
        });

    });
    
    test('GET / should return welcome message', async () => {

    const response = await request(app).get('/');

    expect(response.status).toBe(200);

    expect(response.text).toBe('Hello! Our DevOps application is running.');

});

});
