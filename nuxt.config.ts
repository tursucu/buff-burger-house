export default defineNuxtConfig({
    modules: ['@nuxtjs/tailwindcss'],
    nitro: {
        preset: 'firebase'
    },
    app: {
        head: {
            charset: 'utf-8',
            title: 'Buff Burger House | buffburgerhouse.com',
            meta: [
                { name: 'description', content: 'Şehrin En Lezzetli Burgeri' }
            ],
            link: [{ rel: 'icon', type: 'image/png', href: 'https://firebasestorage.googleapis.com/v0/b/buffburgerhouse-3102a.appspot.com/o/favicon.png?alt=media&token=425b80fe-c698-48ad-a8da-b6c0598ecb5c' }]
        }
    }
})