const fs = require('fs');
const path = require('path');

// 读取images目录下的所有图片文件
const imagesDir = './images';
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'];

try {
    const files = fs.readdirSync(imagesDir);

    // 过滤出图片文件
    const imageFiles = files.filter(file => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
    });

    if (imageFiles.length === 0) {
        console.log('❌ images目录下没有找到图片文件');
        console.log('支持的格式:', imageExtensions.join(', '));
        process.exit(1);
    }

    // 生成JavaScript数组代码
    const arrayContent = imageFiles.map(file => `                '${file}'`).join(',\n');

    console.log('✅ 找到', imageFiles.length, '个图片文件\n');
    console.log('请将以下代码复制到 index.html 的 autoLoadImages 函数中的 imageFiles 数组:');
    console.log('\n================== 复制以下内容 ==================\n');
    console.log('            const imageFiles = [');
    console.log(arrayContent);
    console.log('            ];');
    console.log('\n===============================================\n');

    // 也输出到文件
    const outputContent = `const imageFiles = [\n${arrayContent}\n];`;
    fs.writeFileSync('image_list.txt', outputContent);
    console.log('✅ 文件列表也已保存到 image_list.txt');

} catch (error) {
    console.error('❌ 错误:', error.message);
    console.log('\n请确保:');
    console.log('1. 当前目录下存在 images 文件夹');
    console.log('2. 在包含 index.html 的目录运行此脚本');
}
