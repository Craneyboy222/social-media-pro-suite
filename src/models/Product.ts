import prisma from '../lib/database';

export const findProductById = async (id: number) => {
  return await prisma.product.findUnique({
    where: { id }
  });
};

export const createProduct = async (name: string, description: string, price: number) => {
  return await prisma.product.create({
    data: {
      name,
      description,
      price
    }
  });
};