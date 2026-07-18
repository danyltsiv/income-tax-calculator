import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

export default function setupSwagger(app) {
  const spec = swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Income Tax Calculator API',
        version: '1.0.0',
        description: 'Calculate numbers for your Incomes'
      }
    },
    apis: ['./src/routes/*.js']
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
}
