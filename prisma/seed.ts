import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10)
    const admin = await prisma.user.upsert({
        where: { email: 'admin@emyflix.com' },
        update: {},
        create: {
            email: 'admin@emyflix.com',
            name: 'Administrador geral',
            password: adminPassword,
            role: 'ADMIN',
        },
    })

    // Create test user
    const userPassword = await bcrypt.hash('user123', 10)
    const user = await prisma.user.upsert({
        where: { email: 'user@example.com' },
        update: {},
        create: {
            email: 'user@example.com',
            name: 'Cliente Teste',
            password: userPassword,
            role: 'CUSTOMER',
        },
    })

    // Create categories
    const categoryEletronicos = await prisma.category.upsert({
        where: { slug: 'eletronicos' },
        update: {},
        create: {
            name: 'Eletrônicos',
            slug: 'eletronicos',
        },
    })

    const categoryRoupas = await prisma.category.upsert({
        where: { slug: 'roupas' },
        update: {},
        create: {
            name: 'Roupas',
            slug: 'roupas',
        },
    })

    // Create products
    const productsData = [
        {
            name: 'Smartphone X Pro',
            slug: 'smartphone-x-pro',
            description: 'O mais novo smartphone com câmera de 108MP e bateria de longa duração.',
            price: 4999.00,
            images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2000&auto=format&fit=crop'],
            categoryId: categoryEletronicos.id,
            stock: 50,
            active: true,
        },
        {
            name: 'Notebook Ultra Slim',
            slug: 'notebook-ultra-slim',
            description: 'Notebook leve e potente para trabalho e estudos. Processador de última geração.',
            price: 7500.00,
            images: ['https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=2000&auto=format&fit=crop'],
            categoryId: categoryEletronicos.id,
            stock: 20,
            active: true,
        },
        {
            name: 'Fone de Ouvido Noise Cancelling',
            slug: 'fone-de-ouvido-noise-cancelling',
            description: 'Fones sem fio com cancelamento ativo de ruído.',
            price: 1200.00,
            images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=2000&auto=format&fit=crop'],
            categoryId: categoryEletronicos.id,
            stock: 100,
            active: true,
        },
        {
            name: 'Camiseta de Algodão Premium',
            slug: 'camiseta-algodao-premium',
            description: 'Camiseta básica de algodão 100% orgânico. Super confortável.',
            price: 89.90,
            images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2000&auto=format&fit=crop'],
            categoryId: categoryRoupas.id,
            stock: 200,
            active: true,
        },
        {
            name: 'Jaqueta Corta Vento',
            slug: 'jaqueta-corta-vento',
            description: 'Jaqueta impermeável e corta vento para esportes ou uso diário.',
            price: 299.00,
            images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=2000&auto=format&fit=crop'],
            categoryId: categoryRoupas.id,
            stock: 30,
            active: true,
        }
    ]

    for (const p of productsData) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: {},
            create: p,
        })
    }

    console.log('Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
