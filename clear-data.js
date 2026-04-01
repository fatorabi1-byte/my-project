const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function clearData() {
  console.log('🗑️ در حال پاک کردن همه داده‌ها...\n')

  try {
    const models = Object.keys(prisma).filter(key => 
      !key.startsWith('_') && 
      !key.startsWith('$') && 
      typeof prisma[key]?.deleteMany === 'function'
    )

    console.log('📋 مدل‌های پیدا شده:', models.length, 'عدد\n')

    for (const model of models) {
      try {
        await prisma[model].deleteMany()
        console.log(`✅ ${model}`)
      } catch (e) {
        console.log(`⚠️ ${model} - نیاز به بررسی`)
      }
    }

    console.log('\n' + '═'.repeat(50))
    console.log('🎉 همه داده‌ها پاک شد!')
    console.log('═'.repeat(50))
    
  } catch (error) {
    console.error('❌ خطا:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

clearData()