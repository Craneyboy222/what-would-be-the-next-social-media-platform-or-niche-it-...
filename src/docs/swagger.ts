import swaggerJsDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Enterprise Social Media Platform API',
    version: '1.0.0',
    description: 'API documentation for the Enterprise Social Media Platform',
  },
  servers: [
    {
      url: 'https://api.example.com',
      description: 'Production server'
    },
    {
      url: 'https://staging-api.example.com',
      description: 'Staging server'
    }
  ],
  components: {
    securitySchemes: {
      oauth2: {
        type: 'oauth2',
        flows: {
          authorizationCode: {
            authorizationUrl: 'https://auth.example.com/authorize',
            tokenUrl: 'https://auth.example.com/token',
            scopes: {
              'read': 'Grants read access',
              'write': 'Grants write access',
              'admin': 'Grants access to admin operations'
            }
          }
        }
      }
    }
  },
  security: [
    {
      oauth2: ['read', 'write']
    }
  ]
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsDoc(options);

export default swaggerSpec;