import os

# 读取images目录下的所有图片文件
images_dir = './images'
image_extensions = ('.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp')

try:
    files = os.listdir(images_dir)
    
    # 过滤出图片文件
    image_files = [f for f in files if f.lower().endswith(image_extensions)]
    
    if not image_files:
        print('❌ images目录下没有找到图片文件')
        print('支持的格式:', ', '.join(image_extensions))
        exit(1)
    
    # 生成JavaScript数组代码
    array_content = ',\n'.join([f"                '{file}'" for file in image_files])
    
    print(f'✅ 找到 {len(image_files)} 个图片文件\n')
    print('请将以下代码复制到 index.html 的 autoLoadImages 函数中的 imageFiles 数组:')
    print('\n================== 复制以下内容 ==================\n')
    print('            const imageFiles = [')
    print(array_content)
    print('            ];')
    print('\n===============================================\n')
    
    # 也输出到文件
    output_content = f'const imageFiles = [\n{array_content}\n];'
    with open('image_list.txt', 'w', encoding='utf-8') as f:
        f.write(output_content)
    print('✅ 文件列表也已保存到 image_list.txt')
    
except FileNotFoundError:
    print('❌ 错误: 找不到 images 目录')
    print('\n请确保:')
    print('1. 当前目录下存在 images 文件夹')
    print('2. 在包含 index.html 的目录运行此脚本')
except Exception as e:
    print(f'❌ 错误: {e}')
