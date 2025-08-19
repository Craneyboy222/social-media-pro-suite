import prisma from '../lib/database';

export const findUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id }
  });
};

export const createUser = async (username: string, email: string, passwordHash: string, profileData: any) => {
  return await prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
      profileData
    }
  });
};