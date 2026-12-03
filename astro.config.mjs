// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
    integrations: [vue()],
    site: 'https://lesfousduvolant.org',
    base: '/bad-mauves/',
    fonts: [{
        provider: fontProviders.local(),
        name: "Raleway",
        cssVariable: "--font-raleway",
        options: {
            variants: [{
                src: ['./src/assets/fonts/Raleway-VariableFont_wght.ttf'],
                weight: "100 900",
                style: 'normal'
            }]
        }
    },
        {
            provider: fontProviders.local(),
            name: "Lexend",
            cssVariable: "--font-lexend",
            options: {
                variants: [{
                    src: ['./src/assets/fonts/Lexend-VariableFont_wght.ttf'],
                    weight: "100 900",
                    style: 'normal'
                }]
            }
        }
    ],
});