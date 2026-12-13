import fastify from "fastify";

import swaggerPlugin from "./plugins/swagger";
import jwtPlugin from "./plugins/jwt";

import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";

import { projectRoutes } from "./modules/projects/project.routes";
import { userRoutes } from "./modules/users/user.routes";
import "dotenv/config";
import { authRoutes } from "./modules/auth/auth.routes";
import { contactRoutes } from "./modules/contact/contact.route";
import { skillsRoutes } from "./modules/skills/skills.routes";
import rateLimit from "./plugins/rate-limit";
import errorHandler from "./plugins/error.handler";
import cors from "./plugins/cors";
import multipartPlugin from "./plugins/multipart";
import cloudinary from "./plugins/cloudinary";

const app = fastify({ logger: true });

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

//Plugins
app.register(cors);
app.register(errorHandler);
app.register(jwtPlugin);
app.register(swaggerPlugin);
app.register(rateLimit);
app.register(multipartPlugin);
app.register(cloudinary);

//Rotas
app.get("/", async (request, reply) => {
  return reply.status(200).send({
    message: "Servidor Rodando, visite a documentação por favor!",
  });
});

app.register(authRoutes, {
  prefix: "/auth",
});

app.register(projectRoutes, {
  prefix: "/projects",
});

app.register(userRoutes, {
  prefix: "/users",
});

app.register(contactRoutes, {
  prefix: "/contact",
});

app.register(skillsRoutes, {
  prefix: "/skills",
});

const port = Number(process.env.PORT) || 3000;

app.listen({ port: port, host: "0.0.0.0" }, () => {
  console.log("🚀Servidor rodando...");
});
