import { createFileRoute } from "@tanstack/react-router";
import { createStaticPageResponse } from "../lib/static-page.server";

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () =>
        createStaticPageResponse("/") ??
        new Response("Not found", { status: 404 }),
    },
  },
});
