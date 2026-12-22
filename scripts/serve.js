const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")

const root = path.resolve(__dirname, "..")
const port = Number(process.env.PORT || 3000)
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
}

function resolveFile(url) {
  const cleanUrl = decodeURIComponent(url.split("?")[0])
  const target = cleanUrl === "/" ? "/index.html" : cleanUrl
  const filePath = path.join(root, target)

  if (!filePath.startsWith(root)) {
    return null
  }

  return filePath
}

http
  .createServer((request, response) => {
    const filePath = resolveFile(request.url || "/")

    if (!filePath) {
      response.writeHead(403)
      response.end("Forbidden")
      return
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
        response.end("Not found")
        return
      }

      response.writeHead(200, {
        "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
      })
      response.end(content)
    })
  })
  .listen(port, () => {
    console.log(`Audit dashboard running at http://localhost:${port}`)
  })
