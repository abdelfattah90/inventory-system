import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 بدء إدراج البيانات التجريبية...');

  // ========================================
  // 1. حذف البيانات القديمة (للبدء من الصفر)
  // ========================================
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  console.log('✓ تم حذف البيانات القديمة');

  // ========================================
  // 2. إنشاء المستخدمين
  // ========================================
  const hashedPasswordAdmin = await bcrypt.hash('admin123', 10);
  const hashedPasswordManager = await bcrypt.hash('manager123', 10);
  const hashedPasswordUser = await bcrypt.hash('user123', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@inventory.com',
      name: 'مدير النظام',
      password: hashedPasswordAdmin,
      role: 'ADMIN',
    },
  });

  const manager = await prisma.user.create({
    data: {
      email: 'manager@inventory.com',
      name: 'مدير المخزن',
      password: hashedPasswordManager,
      role: 'MANAGER',
    },
  });

  const user = await prisma.user.create({
    data: {
      email: 'user@inventory.com',
      name: 'مستخدم عادي',
      password: hashedPasswordUser,
      role: 'USER',
    },
  });

  console.log('✓ تم إنشاء 3 مستخدمين');

  // ========================================
  // 3. إنشاء التصنيفات
  // ========================================
  const electronics = await prisma.category.create({
    data: {
      name: 'إلكترونيات',
      description: 'أجهزة إلكترونية وملحقاتها',
    },
  });

  const furniture = await prisma.category.create({
    data: {
      name: 'أثاث',
      description: 'أثاث مكتبي والمنزل',
    },
  });

  const accessories = await prisma.category.create({
    data: {
      name: 'ملحقات',
      description: 'ملحقات مختلفة',
    },
  });

  console.log('✓ تم إنشاء 3 تصنيفات');

  // ========================================
  // 4. إنشاء المنتجات
  // ========================================
  const product1 = await prisma.product.create({
    data: {
      name: 'لاب توب Dell XPS 15',
      sku: 'LAP-001',
      description: 'لابتوب عالي الأداء للعمل والتصميم',
      price: 1299.99,
      cost: 900.00,
      quantity: 25,
      minStock: 5,
      categoryId: electronics.id,
      imageUrl: 'https://via.placeholder.com/300?text=Dell+XPS+15',
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'ماوس لاسلكي Logitech',
      sku: 'MSE-001',
      description: 'ماوس لاسلكي مريح وسهل الاستخدام',
      price: 29.99,
      cost: 15.00,
      quantity: 100,
      minStock: 20,
      categoryId: electronics.id,
      imageUrl: 'https://via.placeholder.com/300?text=Wireless+Mouse',
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: 'لوحة مفاتيح ميكانيكية',
      sku: 'KEY-001',
      description: 'لوحة مفاتيح ميكانيكية RGB',
      price: 89.99,
      cost: 50.00,
      quantity: 45,
      minStock: 10,
      categoryId: electronics.id,
      imageUrl: 'https://via.placeholder.com/300?text=Mechanical+Keyboard',
    },
  });

  const product4 = await prisma.product.create({
    data: {
      name: 'كرسي مكتبي أرجونوميك',
      sku: 'CHR-001',
      description: 'كرسي مكتبي مريح بتصميم أرجونوميك',
      price: 299.99,
      cost: 180.00,
      quantity: 15,
      minStock: 3,
      categoryId: furniture.id,
      imageUrl: 'https://via.placeholder.com/300?text=Office+Chair',
    },
  });

  const product5 = await prisma.product.create({
    data: {
      name: 'مكتب خشبي 120 سم',
      sku: 'DSK-001',
      description: 'مكتب خشبي متين وعملي',
      price: 199.99,
      cost: 120.00,
      quantity: 8,
      minStock: 2,
      categoryId: furniture.id,
      imageUrl: 'https://via.placeholder.com/300?text=Wooden+Desk',
    },
  });

  const product6 = await prisma.product.create({
    data: {
      name: 'كابل USB-C',
      sku: 'CAB-001',
      description: 'كابل USB-C عالي السرعة 2 متر',
      price: 12.99,
      cost: 5.00,
      quantity: 200,
      minStock: 50,
      categoryId: accessories.id,
      imageUrl: 'https://via.placeholder.com/300?text=USB+Cable',
    },
  });

  console.log('✓ تم إنشاء 6 منتجات');

  // ========================================
  // 5. إنشاء الطلبات
  // ========================================
  const order1 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-001-2024',
      userId: admin.id,
      totalAmount: 1329.98,
      status: 'DELIVERED',
      notes: 'تم تسليمه بنجاح',
    },
  });

  const order2 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-002-2024',
      userId: manager.id,
      totalAmount: 389.98,
      status: 'CONFIRMED',
      notes: 'جاهز للشحن',
    },
  });

  const order3 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-003-2024',
      userId: user.id,
      totalAmount: 599.99,
      status: 'PENDING',
      notes: 'قيد المراجعة',
    },
  });

  console.log('✓ تم إنشاء 3 طلبات');

  // ========================================
  // 6. إنشاء تفاصيل الطلبات (OrderItems)
  // ========================================
  await prisma.orderItem.create({
    data: {
      orderId: order1.id,
      productId: product1.id,
      quantity: 1,
      price: 1299.99,
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: order1.id,
      productId: product2.id,
      quantity: 1,
      price: 29.99,
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: order2.id,
      productId: product3.id,
      quantity: 2,
      price: 89.99,
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: order2.id,
      productId: product6.id,
      quantity: 10,
      price: 12.99,
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: order3.id,
      productId: product4.id,
      quantity: 2,
      price: 299.99,
    },
  });

  console.log('✓ تم إنشاء تفاصيل الطلبات');

  // ========================================
  // نهاية
  // ========================================
  console.log('✅ تم إدراج جميع البيانات التجريبية بنجاح!');
}

main()
  .catch((e) => {
    console.error('❌ حدث خطأ:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });