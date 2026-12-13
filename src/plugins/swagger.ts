import fp from "fastify-plugin";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { jsonSchemaTransform } from "fastify-type-provider-zod";

export default fp(async (app) => {
  await app.register(swagger, {
    openapi: {
      info: {
        title: "Portfolio API",
        description:
          "API REST para gestão completa do portfólio pessoal: autenticação JWT, perfil público e currículo (PDF), projetos (rascunho/publicação e ordenação), stack tecnológico e caixa de mensagens de contacto.",
        version: "1.1.0",
      },
      tags: [
        { name: "Auth", description: "Autenticação e recuperação de palavra-passe" },
        { name: "Users", description: "Perfil público, conta de administrador, avatar e currículo PDF" },
        { name: "Projects", description: "Gestão, publicação e reordenação de projetos" },
        { name: "Skills", description: "Secção Stack Tecnológico, categorias e tecnologias" },
        { name: "Contact", description: "Formulário público de contacto e caixa de entrada admin" },
        { name: "Upload", description: "Upload e remoção de imagens de projetos" },
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
    },
    transform: jsonSchemaTransform,
  });

  await app.register(swaggerUi, {
    routePrefix: "/docs",
  });
});
