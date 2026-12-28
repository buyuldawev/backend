import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const router: Router = Router();

router.use(
  "/",
  createProxyMiddleware({
    target: "http://order-service:3002",
    changeOrigin: true
  })
);

export default router;