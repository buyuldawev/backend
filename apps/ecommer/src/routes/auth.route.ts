import { Request, Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const router: Router = Router();

router.use(
  "/",
  createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true,

    on: {
      proxyReq: (proxyReq, req: Request) => {
        console.log(
          `[GATEWAY] ${req.method} ${req.originalUrl} -> ${proxyReq.path}`
        );
      },

      proxyRes: (proxyRes, req) => {
        console.log(
          `[GATEWAY] Response: ${proxyRes.statusCode} ${req.originalUrl}`
        );
      },

      error: (err, req) => {
        console.error(
          `[GATEWAY] Proxy error: ${req.originalUrl}`,
          err.message
        );
      }
    }
  })
);

// router.get("/", (req, res) => {
//   return res.status(200).json({
//     message: "Auth route..."
//   })
// })

export default router;