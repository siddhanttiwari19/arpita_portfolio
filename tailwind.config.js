const c = n => `var(--${n})`
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Inter','system-ui','sans-serif'], mono: ['JetBrains Mono','ui-monospace','monospace'] },
    colors: { bg: c('bg'), bg2: c('bg2'), surface: c('surface'), ink: c('ink'), muted: c('muted'), line: c('line'), accent: c('accent'), dark: c('dark'), deep: c('deep') },
    keyframes: { float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } } },
    animation: { float: 'float 5s ease-in-out infinite' }
  } }
}
