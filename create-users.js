const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function createDefaultUsers() {
  console.log('👤 در حال ساخت کاربران پیش‌فرض...\n')

  try {
    const adminPassword = await bcrypt.hash('admin123', 10)
    await prisma.user.create({
      data: {
        id: 'user-admin',
        username: 'admin',
        password: adminPassword,
        phone: '09121234567',
        email: 'admin@company.com',
        role: 'admin',
        mustChangePassword: false,
        updatedAt: new Date()
      }
    })
    console.log('✅ کاربر ادمین: admin / admin123')

    const hrPassword = await bcrypt.hash('hr123', 10)
    await prisma.user.create({
      data: {
        id: 'user-hr',
        username: 'hr_manager',
        password: hrPassword,
        phone: '09121234568',
        email: 'hr@company.com',
        role: 'hr_manager',
        mustChangePassword: false,
        updatedAt: new Date()
      }
    })
    console.log('✅ کاربر HR: hr_manager / hr123')

    const empPassword = await bcrypt.hash('emp123', 10)
    await prisma.user.create({
      data: {
        id: 'user-emp',
        username: 'employee',
        password: empPassword,
        phone: '09121234569',
        email: 'employee@company.com',
        role: 'employee',
        mustChangePassword: false,
        updatedAt: new Date()
      }
    })
    console.log('✅ کاربر کارمند: employee / emp123')

    console.log('\n🎉 کاربران ساخته شدند!')

  } catch (error) {
    console.error('❌ خطا:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

createDefaultUsers()