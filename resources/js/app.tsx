/* eslint-disable @typescript-eslint/consistent-type-imports */
import { createInertiaApp } from '@inertiajs/react'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import { JSX, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'

import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/manrope/800.css'

import '../css/app.css'

import { CartProvider } from '@/context/cartcontext'
import { initializeTheme } from '@/hooks/use-appearance'

const appName = import.meta.env.VITE_APP_NAME || 'Sopane'

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    resolve: async (name) => {
        const resolved = await resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        )

        const page = resolved as {
            default: (props: any) => JSX.Element
        }

        const OriginalPage = page.default

        return {
            ...page,
            default: (props: any) => (
                <CartProvider>
                    <OriginalPage {...props} />
                </CartProvider>
            ),
        }
    },

    setup({ el, App, props }) {
        const root = createRoot(el)

        root.render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        )
    },

    progress: {
        color: '#1e293b',
    },
})

initializeTheme()
