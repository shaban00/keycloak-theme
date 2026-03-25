import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from "vite";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        keycloakify({
            themeName: "keycloak-theme",
            accountThemeImplementation: "Single-Page",
            groupId: "keycloak-theme",
            artifactId: "keycloak-theme",
            keycloakVersionTargets: {
                "22-to-25": false,
                "all-other-versions": "keycloak-theme.jar",
            },
        }),
    ],
    build: {
        chunkSizeWarningLimit: 1000, //kB
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
    },
});
