const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;
// 模拟读取内置资源
//const localIcon = fs.existsSync('./public/favicon.ico');
// 模拟读取挂载资源
const externalPage = fs.existsSync('/app/public_static/error.html');

app.get('/', (req, res) => {
    // 尝试读取挂载的静态目录内容
    const staticPath = '/app/public_static';
    let staticFiles = [];
    try {
        staticFiles = fs.readdirSync(staticPath);
    } catch (e) {
        staticFiles = ["挂载目录读取失败"];
    }

    res.send(`
        <h1>Docker 自动化测试成功！</h1>
        <p>Node 版本: ${process.version}</p>
        <p>当前运行目录: ${__dirname}</p>
        <hr>
        <h3>挂载审计 (/app/public_static):</h3>
        <ul>
            ${staticFiles.map(f => `<li>${f}</li>`).join('')}
        </ul>
    `);
});

app.listen(port, () => {
    console.log(`测试容器已启动：http://localhost:${port}`);
});
