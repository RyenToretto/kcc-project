/**
 * 纠正 /client（无尾斜杠）导致 ./styles.css 解析到站根、页面「裸奔」的问题。
 * 须在 CSS 之前以同步脚本引入。
 */
;(function () {
  const path = location.pathname
  // /client 或 /xxx/client → /client/
  if (/\/client$/i.test(path)) {
    location.replace(path + '/' + location.search + location.hash)
    return
  }
  // /client/index.html → /client/
  if (/\/client\/index\.html$/i.test(path)) {
    location.replace(path.replace(/index\.html$/i, '') + location.search + location.hash)
  }
})()
