const fs = require('fs')
const path = require('path')

function replaceInDir(dir) {
  const files = fs.readdirSync(dir)
  
  for (const file of files) {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)
    
    if (stat.isDirectory()) {
      replaceInDir(filePath)
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      let content = fs.readFileSync(filePath, 'utf8')
      if (content.includes('دپارتمان')) {
        content = content.replace(/دپارتمان/g, 'واحد سازمانی')
        fs.writeFileSync(filePath, content, 'utf8')
        console.log('✅ ' + filePath)
      }
    }
  }
}

console.log('🔄 در حال جایگزینی...')
replaceInDir('./src')
console.log('🎉 تمام شد!')