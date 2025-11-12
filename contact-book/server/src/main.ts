import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: false,
  });

  await app.listen(3000);
  console.log("✓ Server running on http://localhost:3000");
}

bootstrap();
