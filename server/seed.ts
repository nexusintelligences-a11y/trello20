import { storage } from "./storage";
import { neon } from "@neondatabase/serverless";

if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

const sql = neon(process.env.DATABASE_URL!);

// Script para adicionar dados de exemplo no banco de dados
async function seed() {
  try {
    console.log("🌱 Iniciando seed do banco de dados...");

    // Criar usuário de exemplo com ID fixo usando SQL direto
    await sql`
      INSERT INTO users (id, username, password, email, created_at)
      VALUES ('current-user-id', 'usuario_demo', 'senha123', 'demo@example.com', NOW())
      ON CONFLICT (id) DO NOTHING
    `;
    console.log("✅ Usuário criado");

    // Criar quadro com ID fixo "board-demo" para compatibilidade com o frontend
    await sql`
      INSERT INTO boards (id, title, description, owner_id, created_at, updated_at)
      VALUES ('board-demo', 'Meu quadro do Trello', 'Quadro de demonstração com todas as funcionalidades', 'current-user-id', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING
    `;
    console.log("✅ Quadro criado");

    // Criar etiquetas padrão personalizadas automaticamente
    await storage.createDefaultLabelsForBoard("board-demo");
    console.log("✅ Etiquetas padrão criadas");
    
    // Adicionar membro ao quadro
    await storage.addBoardMember({
      boardId: "board-demo",
      userId: "current-user-id",
      role: "owner",
    });
    console.log("✅ Membro adicionado ao quadro");

    console.log("\n🎉 Seed concluído com sucesso!");
    console.log(`Board ID: board-demo`);
    console.log(`User ID: current-user-id`);
    
    return { boardId: "board-demo", userId: "current-user-id" };
  } catch (error) {
    console.error("❌ Erro ao fazer seed:", error);
    throw error;
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  seed()
    .then(() => {
      console.log("✅ Processo de seed finalizado");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Falha no seed:", error);
      process.exit(1);
    });
}

export { seed };
