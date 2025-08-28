// import { PrismaClient } from '@prisma/client';
import { PrismaClient } from '@/generated/prisma';

let prisma: PrismaClient;

declare global {
  // TypeScript için global prisma tipi
  // Hot reload sırasında birden fazla instance oluşmasını engellemek için
  // globalThis üzerinde saklıyoruz
  var prisma: PrismaClient | undefined;
}

if (process.env.NODE_ENV === 'production') {
  // Production ortamında direkt yeni instance oluştur
  prisma = new PrismaClient();
} else {
  // Development ortamında, hot reload sırasında zaten varsa onu kullan
  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
}

export default prisma;
