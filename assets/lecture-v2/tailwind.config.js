// lecture-draft-v2.html 전용 Tailwind 설정. 페이지에 새 Tailwind 클래스를 쓰면 아래 명령으로 tw.css를 다시 만든다.
// npx tailwindcss@3 -c assets/lecture-v2/tailwind.config.js -i assets/lecture-v2/input.css -o assets/lecture-v2/tw.css --minify
const base = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['var(--font-body)'],
            mono: ['var(--font-mono)'],
          },
          colors: (() => {
            const c = (n) => `rgb(var(--c-${n}) / <alpha-value>)`;
            return {
              ink: { DEFAULT: c('ink'), 2: c('ink-2'), card: c('card'), line: c('line') },
              deep: c('deep'),
              fg: { DEFAULT: c('fg'), 2: c('fg-2'), 3: c('fg-3'), 4: c('fg-4'), 5: c('fg-5') },
              mint: c('mint'),
              paper: { DEFAULT: c('paper'), line: c('paper-line'), ink: c('paper-ink'), 'ink-2': c('paper-ink-2') },
              film: c('film'), dusk: c('dusk'),
              stand: { 1: c('stand-1'), 2: c('stand-2'), 3: c('stand-3') },
              mock: { paper: c('mock-paper'), ink: c('mock-ink'), a: c('mock-a'), b: c('mock-b'), c: c('mock-c') },
              ok: c('ok'), warn: c('warn'),
            };
          })(),
        },
      },
    };
module.exports = { ...base, content: ['./lecture-draft-v2.html', './assets/ai-panel/*.js', './assets/seoul-reel/*.js'] };
