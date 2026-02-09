import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.movies.createMany({
        data: [
            {
                title: 'Interestelar',
                description: 'Exploração espacial em busca da sobrevivência da humanidade',
                duration: 169,
                genre: 'Ficção Científica',
                rating: 8.6,
                available: true,
            },
            {
                title: 'O Poderoso Chefão',
                description: 'A história de uma família mafiosa italiana nos Estados Unidos',
                duration: 175,
                genre: 'Drama',
                rating: 9.2,
                available: true,
            },
            {
                title: 'Toy Story',
                description: 'Brinquedos ganham vida quando os humanos não estão por perto',
                duration: 81,
                genre: 'Animação',
                rating: 8.3,
                available: true,
            },
            {
                title: 'Corra!',
                description: 'Um suspense psicológico cheio de reviravoltas',
                duration: 104,
                genre: 'Terror',
                rating: 7.7,
                available: true,
            },
            {
                title: 'Titanic',
                description: 'Um romance que acontece durante uma grande tragédia marítima',
                duration: 195,
                genre: 'Romance',
                rating: 7.8,
                available: true,
            },
            {
                title: 'Os Vingadores',
                description: 'Heróis se unem para salvar o mundo de uma grande ameaça',
                duration: 143,
                genre: 'Ação',
                rating: 8.0,
                available: true,
            },
            {
                title: 'Se Beber Não Case',
                description: 'Uma comédia sobre uma despedida de solteiro que deu errado',
                duration: 100,
                genre: 'Comédia',
                rating: 7.4,
                available: false,
            },
            {
                title: 'Psicose',
                description: 'Um clássico suspense envolvendo um misterioso motel',
                duration: 109,
                genre: 'Suspense',
                rating: 8.5,
                available: true,
            },
            {
                title: 'O Iluminado',
                description: 'Uma família isolada em um hotel com eventos aterrorizantes',
                duration: 146,
                genre: 'Terror',
                rating: 8.4,
                available: false,
            },
            {
                title: 'Forrest Gump',
                description: 'A história de um homem simples vivendo grandes momentos históricos',
                duration: 142,
                genre: 'Drama',
                rating: 8.8,
                available: true,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
