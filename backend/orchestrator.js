/**
 * @fileoverview Local Development Microservices Orchestrator.
 * Boots Content Service (5001), Inquiry Service (5002), Careers Service (5003),
 * and API Gateway (5000) cleanly with graceful shutdown hooks.
 */

const { Logger } = require('./shared');
const ContentMicroservice = require('./services/content-service/server');
const InquiryMicroservice = require('./services/inquiry-service/server');
const CareersMicroservice = require('./services/careers-service/server');
const GatewayServer = require('./gateway/server');

async function bootstrapPlatform() {
  const logger = new Logger('orchestrator');
  logger.info('Starting Narad Studio MERN Microservices Platform...');

  const services = [
    new ContentMicroservice(),
    new InquiryMicroservice(),
    new CareersMicroservice(),
  ];

  // Boot all domain microservices concurrently before opening the API Gateway edge
  await Promise.all(services.map((svc) => svc.start()));

  const gateway = new GatewayServer();
  await gateway.start();

  logger.info('All microservices & API Gateway are online.');

  const shutdown = async (signal) => {
    logger.info(`Received ${signal}. Gracefully shutting down all services...`);
    await gateway.stop();
    await Promise.all(services.map((svc) => svc.stop()));
    process.exit(0);
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrapPlatform().catch((error) => {
  console.error('Fatal orchestrator error:', error);
  process.exit(1);
});
