/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                'bg-header': '#1e1e1e',
                'bg-sky': '#228ee5',
                'bg-search': '#616161',
                'bg-body': '#201c1c',
                primary: '#fe592a',
            },
            backgroundImage: {
                'orange-button': 'linear-gradient(114.88deg, #fe592a 0%, #e93013 97.15%)',
            },
        },
    },
    plugins: [],
};
