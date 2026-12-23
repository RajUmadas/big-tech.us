const qualifications = [
  'You set up your own Wi-Fi.',
  'You paired your AirPods.',
  'You said please to ChatGPT.',
  'You installed RAM once.',
  'You cleared your cache.',
  'You restarted the router.',
  'You fixed Mom’s Netflix.',
  'You rejected cookies once.',
  'You survived a Teams call.',
  'You changed your ringtone.',
  'You successfully exited Vim.',
]
let q = Math.floor(Math.random() * qualifications.length)

const modal = document.querySelector('dialog'),
  canvas = document.querySelector('canvas'),
  ctx = canvas.getContext('2d'),
  seal = new Image()
seal.src = '/seal.svg'
async function issue() {
  await seal.decode()
  const ink = '#122641',
    red = '#af2c22',
    gold = '#c68c39'
  ctx.fillStyle = '#fff6df'
  ctx.fillRect(0, 0, 1600, 1000)
  ;[26, 40, 59].forEach((x, i) => {
    ctx.lineWidth = [10, 3, 2][i]
    ctx.strokeStyle = i === 2 ? gold : ink
    ctx.strokeRect(x, x, 1600 - x * 2, 1000 - x * 2)
  })
  function line(t, y, f, c = ink) {
    ctx.fillStyle = c
    ctx.font = f
    ctx.textAlign = 'center'
    ctx.fillText(t, 800, y, 1400)
  }
  line(
    '★    ★    ★      BIG-TECH.US    /    BIG TECH NEWS NETWORK      ★    ★    ★',
    134,
    'bold 30px Courier New',
    red,
  )
  line('Senior Tech Correspondent', 265, 'bold 101px Georgia')
  line('In God We Trust. In Technology We Speculate.', 338, 'italic 45px Georgia')
  line('PRESS CREDENTIALS   /   QUALIFICATIONS', 444, 'bold 30px Courier New', red)
  line(qualifications[q], 532, 'bold 69px Georgia')
  line(q === 10 ? 'You’re overqualified.' : 'You’re qualified.', 608, 'italic bold 59px Georgia', red)
  line(
    'You may now advise Congress on artificial intelligence and semiconductor policy.',
    689,
    '36px Georgia',
  )
  ctx.drawImage(seal, 698, 713, 204, 204)
  line('BIG-TECH.US                         NO EXPIRATION', 831, 'bold 33px Courier New')
  line('PARODY  •  NO ACTUAL CREDENTIALS CONFERRED', 922, 'bold 19px Courier New')
  document.querySelector('#credential-text').textContent =
    'Big Tech News Network parody press credentials. Senior Tech Correspondent. ' +
    qualifications[q] +
    (q === 10 ? ' You’re overqualified.' : ' You’re qualified.') +
    ' No actual credentials conferred.'
  if (!modal.open) modal.showModal()
}
document.querySelectorAll('.shuffle').forEach(
  (el) =>
    (el.onclick = (e) => {
      e.stopPropagation()
      q = (q + 1 + Math.floor(Math.random() * (qualifications.length - 1))) % qualifications.length
      issue()
    }),
)
document.querySelectorAll('.cert').forEach(
  (el) =>
    (el.onclick = (e) => {
      e.stopPropagation()
      issue()
    }),
)
const save = document.querySelector('.save'),
  share = document.querySelector('.share')
save.onclick = () => {
  const a = document.createElement('a')
  a.download = 'big-tech-expert.png'
  a.href = canvas.toDataURL()
  a.click()
}
if (!navigator.canShare?.({ files: [new File(['x'], 'test.png', { type: 'image/png' })] }))
  share.hidden = true
share.onclick = () =>
  canvas.toBlob(async (blob) => {
    try {
      await navigator.share({ files: [new File([blob], 'big-tech-expert.png', { type: 'image/png' })] })
    } catch (e) {
      if (e.name !== 'AbortError') save.click()
    }
  })
document.querySelector('.close').onclick = () => modal.close()
