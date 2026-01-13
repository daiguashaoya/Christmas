// 自动加载images目录下的图片
function autoLoadImages() {
    // 预设的图片文件列表
    // 注意: 浏览器无法直接读取本地目录,需要手动列出文件名
    const imageFiles = [
        '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg',
        '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg',
        // 可以继续添加更多图片文件名
    ];

    const loaderDiv = document.getElementById('loader');
    loaderDiv.style.display = 'block';

    controls.autoRotate = false;
    imageTextures = [];

    const loadPromises = [];
    const loadedTextures = [];

    imageFiles.forEach((filename, index) => {
        const promise = new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            
            img.onload = () => {
                const texture = new THREE.Texture(img);
                texture.needsUpdate = true;
                texture.colorSpace = THREE.SRGBColorSpace;
                const aspectRatio = img.width / img.height;
                loadedTextures.push({ texture, index, aspectRatio });
                resolve();
            };
            
            img.onerror = () => {
                console.warn(`无法加载图片: ${filename}`);
                resolve(); // 即使失败也继续
            };
            
            img.src = `images/${filename}`;
        });
        
        loadPromises.push(promise);
    });

    Promise.all(loadPromises).then(() => {
        if (loadedTextures.length === 0) {
            console.log('未找到图片,请手动上传或检查images目录');
            loaderDiv.style.display = 'none';
            return;
        }

        loadedTextures.sort((a, b) => a.index - b.index);
        imageTextures = loadedTextures.map(item => item.texture);

        // 为每个粒子创建照片材质
        particles.forEach((particle, index) => {
           const tex = imageTextures[index % imageTextures.length];
            const photoMaterial = new THREE.SpriteMaterial({
                map: tex,
                transparent: true,
                opacity: 0
            });
            particle.userData.photoMaterial = photoMaterial;
            particle.userData.textureIndex = index % imageTextures.length;
            particle.userData.aspectRatio = loadedTextures[index % imageTextures.length].aspectRatio;
        });

        hasUploadedImages = true;
        loaderDiv.style.display = 'none';

        if (scrollProgress < 0.8) {
            document.getElementById('click-hint').style.display = 'block';
        }
        
        console.log(`成功加载 ${loadedTextures.length} 张图片`);
    });
}
