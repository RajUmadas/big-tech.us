import * as rules from './games.mjs'
import './press.mjs'

const $ = (selector) => document.querySelector(selector)
const app = $('#game')
const system = matchMedia('(prefers-color-scheme: dark)')
let manual = false
function theme(dark) {
  $('article').classList.toggle('dark', dark)
  document.body.classList.toggle('dim', dark)
  $('dialog').classList.toggle('dim', dark)
  $('.mode').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode')
}
theme(system.matches)
system.onchange = () => {
  if (!manual) theme(system.matches)
}
$('.mode').onclick = () => {
  manual = true
  theme(!$('article').classList.contains('dark'))
}

const motion = matchMedia('(prefers-reduced-motion: reduce)')
function pause(stopped) {
  $('.ticker').classList.toggle('paused', stopped)
  $('.pause').textContent = stopped ? '▶' : 'Ⅱ'
  $('.pause').setAttribute('aria-label', stopped ? 'Resume expert ticker' : 'Pause expert ticker')
}
pause(motion.matches)
motion.onchange = () => pause(motion.matches)
$('.pause').onclick = () => pause(!$('.ticker').classList.contains('paused'))

const lineup = {
  hearing: ['Congressional Hearing', 'On the Hill', hearing],
  apology: ['Apology Generator', 'Damage control', apology],
  blame: ['Is It Big Tech’s Fault?', 'Fact check', blame],
  value: ['What’s Your Data Worth?', 'Money watch', value],
  dinner: ['The State Dinner', 'White House', dinner],
}
const dollars = (n) => '$' + n.toLocaleString('en-US')
const button = (id, label) => '<button id="' + id + '">' + label + '</button>'
const select = (id, title, items) =>
  '<label>' +
  title +
  '<select id="' +
  id +
  '">' +
  items.map((v, i) => '<option value="' + i + '">' + v + '</option>').join('') +
  '</select></label>'
const range = (i, label, max, start) =>
  '<label for="r' +
  i +
  '"><span>' +
  label +
  ' <output>' +
  start +
  '</output></span><input type="range" id="r' +
  i +
  '" min="0" max="' +
  max +
  '" value="' +
  start +
  '"></label>'
const read = (i) => Number($('#r' + i).value)
function sliders(onchange = () => {}) {
  app.querySelectorAll('input[type=range]').forEach(
    (el) =>
      (el.oninput = () => {
        el.previousElementSibling.querySelector('output').value = el.value
        onchange()
      }),
  )
}

let current
function route() {
  const legacy = location.hash.slice(1)
  if (Object.hasOwn(lineup, legacy) || legacy === 'home') {
    history.replaceState(null, '', legacy === 'home' ? '/' : '/' + legacy + '/')
  }
  current = location.pathname.split('/')[1]
  const home = !Object.hasOwn(lineup, current)
  $('#home').hidden = !home
  app.hidden = home
  app.replaceChildren()
  document.title = (home ? 'Big Tech News Network' : lineup[current][0]) + ' • BIG-TECH.US'
  if (!home) {
    const [title, segment, start] = lineup[current]
    const links = Object.entries(lineup)
      .map(([id, [name]]) => '<option value="' + id + '">' + name + '</option>')
      .join('')
    app.innerHTML =
      '<div class="crumb"><a href="/" id="back">← Newsroom</a><span>● ' +
      segment +
      '　 /　 SATIRE</span><select id="games" aria-label="Switch games"><option value="" disabled selected>All games</option>' +
      links +
      '</select></div><h1 tabindex="-1">' +
      title +
      '</h1><div id="scene"></div>'
    $('#games').onchange = (event) => {
      navigate('/' + event.target.value + '/')
      event.target.selectedIndex = 0
    }
    start()
  }
  window.scrollTo(0, 0)
}
function navigate(path) {
  if (location.pathname === path) return
  history.pushState(null, '', path)
  route()
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a')
  if (
    !link ||
    link.origin !== location.origin ||
    event.button ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.shiftKey
  )
    return
  if (link.pathname === '/' || Object.keys(lineup).some((name) => link.pathname === '/' + name + '/')) {
    event.preventDefault()
    navigate(link.pathname)
  }
})
window.addEventListener('popstate', route)
window.addEventListener('hashchange', () => {
  if (location.hash) route()
})
route()

function scene(html) {
  $('#scene').innerHTML = html
  $('#game h1').focus({ preventScroll: true })
}
function split(left, right) {
  scene('<div class="columns"><div>' + left + '</div><div class="panel">' + right + '</div></div>')
}
function studio(text) {
  return '<img class="illustration" alt="" src="/' + current + '.svg"><p class="deck">' + text + '</p>'
}

// Keep the private input out of the result image. Only the fictional verdict is exported.
function finish(title, text, extra = '', bind = () => {}) {
  const ids = Object.keys(lineup),
    next = ids[(ids.indexOf(current) + 1) % ids.length]
  scene(
    '<div class="receipt"><div id="output" aria-live="polite"><small>BIG-TECH.US　 /　 ' +
      lineup[current][1].toUpperCase() +
      '</small><h2></h2><p></p></div><div class="buttons">' +
      button('download', 'Download PNG') +
      extra +
      button('retry', 'Play again') +
      '</div><a href="/' +
      next +
      '/">Up next　 /　 ' +
      lineup[next][0] +
      ' →</a></div>',
  )
  $('#output h2').textContent = title
  $('#output p').textContent = text
  $('#download').onclick = () => download(title, text)
  $('#retry').onclick = route
  window.scrollTo(0, 0)
  bind()
}
function download(title, text) {
  const canvas = document.createElement('canvas'),
    ctx = canvas.getContext('2d')
  function wrap(words, font) {
    ctx.font = font
    const lines = []
    for (const paragraph of words.split('\n')) {
      let line = ''
      for (const word of paragraph.split(' ')) {
        const next = line ? line + ' ' + word : word
        if (ctx.measureText(next).width > 1060) {
          lines.push(line)
          line = word
        } else line = next
      }
      lines.push(line)
    }
    return lines
  }
  const big = 'bold 64px Arial',
    body = '38px Arial'
  const heads = wrap(title, big),
    lines = wrap(text, body)
  canvas.width = 1200
  canvas.height = Math.max(680, 300 + heads.length * 76 + lines.length * 50)
  ctx.fillStyle = '#102143'
  ctx.fillRect(0, 0, 1200, canvas.height)
  ctx.fillStyle = '#d72740'
  ctx.fillRect(0, 0, 1200, 18)
  ctx.fillStyle = 'white'
  ctx.font = 'bold 33px Arial'
  ctx.fillText('BIG-TECH.US    /    ' + lineup[current][0].toUpperCase(), 70, 94)
  let y = 192
  ctx.font = big
  ctx.fillStyle = '#ffca49'
  for (const line of heads) {
    ctx.fillText(line, 70, y)
    y += 76
  }
  ctx.font = body
  ctx.fillStyle = 'white'
  for (const line of lines) {
    ctx.fillText(line, 70, y)
    y += 50
  }
  ctx.font = 'bold 24px Arial'
  ctx.fillText(
    'BIG TECH NEWS NETWORK     ★     SATIRE     /     IN TECHNOLOGY WE SPECULATE',
    70,
    canvas.height - 48,
  )
  const link = document.createElement('a')
  link.href = canvas.toDataURL()
  link.download = 'big-tech-' + current + '.png'
  link.click()
}

function broadcast(label, headline) {
  const bulletin = $('#bulletin')
  bulletin.textContent = headline
  $('#flash-label').textContent = '● BREAKING　 /　 ' + label
  if (!motion.matches) {
    bulletin.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 270 },
    )
  }
}

function hearing() {
  const rounds = rules.hearing(),
    picks = []
  function turn() {
    const round = rounds[picks.length]
    const result = rules.score(picks)
    if (!round) {
      finish(
        result.title,
        'Evasion score   ' +
          result.points +
          '/100\nQuestions dodged   ' +
          result.dodged +
          '/5\nStock   ' +
          result.stock +
          '   •   Approval   ' +
          result.approval +
          '   •   Outrage   ' +
          result.outrage +
          '\n\nLast words on the record\n“' +
          picks.at(-1).line +
          '”',
      )
      return
    }
    split(
      studio(
        'You’re the CEO. Dodge five questions while keeping investors, voters and Congress happy.',
      ) + '<div class="meters"></div>',
      '<small>ROUND ' +
        (picks.length + 1) +
        ' OF 5　 /　 SEN. DIALTON</small><blockquote>“' +
        round.question +
        '”</blockquote>' +
        round.answers
          .map((a, i) => '<button class="answer"><b>' + 'ABCD'[i] + '</b>' + a.line + '</button>')
          .join('') +
        '<div id="reaction" role="status"></div>',
    )
    function meters(data) {
      $('.meters').innerHTML = ['stock', 'approval', 'outrage']
        .map(
          (k) =>
            '<label>' +
            k +
            '　' +
            data[k] +
            '<progress max="100" value="' +
            data[k] +
            '"></progress></label>',
        )
        .join('')
    }
    meters(result)
    const buttons = app.querySelectorAll('.answer')
    buttons.forEach(
      (el, i) =>
        (el.onclick = () => {
          picks.push(round.answers[i])
          buttons.forEach((b) => (b.disabled = true))
          el.classList.add('chosen')
          const after = rules.score(picks)
          meters(after)
          const delta = ['stock', 'approval', 'outrage']
            .map((k) => k + ' ' + (after[k] > result[k] ? '+' : '') + (after[k] - result[k]))
            .join('　')
          $('#reaction').innerHTML =
            '<div class="newsflash"><small id="flash-label"></small><p id="bulletin"></p></div><strong>' +
            delta +
            '</strong>' +
            button('next', picks.length === 5 ? 'Get my report card →' : 'Next question →')
          broadcast('ON THE HILL', round.answers[i].headline)
          $('#next').onclick = turn
          $('#next').focus({ preventScroll: true })
          $('#next').scrollIntoView({ block: 'nearest' })
        }),
    )
    window.scrollTo(0, 0)
  }
  turn()
}

function apology() {
  const subjects = [
    'Subscription trap',
    'Support bot loop',
    'AI training data',
    'Smart toaster',
    'Printer ink',
    'Friends in the feed',
    'Low battery ads',
    'AI minutes',
    'Smart curtains',
    'Sponsored memories',
    'Rebranding spree',
    'Human support fee',
  ]
  split(
    studio(
      'You’re nine minutes into a national scandal. Legal needs a statement before anyone asks what happened.',
    ),
    select('issue', 'Today’s scandal', subjects) +
      '<p id="incident" aria-live="polite"></p>' +
      select('voice', 'Who’s speaking?', rules.voices) +
      ['Legal cover', 'Blame shifting', 'Corporate jargon'].map((s, i) => range(i, s, 2, 1)).join('') +
      '<p class="note">Actual remorse　 /　 Disabled by counsel</p>' +
      button('generate', 'Draft the statement →'),
  )
  function describe() {
    $('#incident').textContent = 'We’re under fire for ' + rules.scandals[$('#issue').value] + '.'
  }
  $('#issue').onchange = describe
  describe()
  sliders()
  $('#generate').onclick = () => {
    const opts = {
      issue: rules.scandals[$('#issue').value],
      voice: Number($('#voice').value),
      legal: read(0),
      blame: read(1),
      jargon: read(2),
    }
    let variant = Math.floor(Math.random() * 4)
    function publish() {
      finish(
        'A message from our team',
        rules.apology(opts, variant++),
        button('again', 'Change the closing line'),
        () => {
          $('#again').onclick = publish
        },
      )
    }
    publish()
  }
}

function blame() {
  split(
    studio('Pick a problem. Our panel of experts will clear your name in one click.'),
    '<small>INVESTIGATIONS DESK</small><h2>What went wrong?</h2>' +
      '<div class="complaints">' +
      rules.complaints.map((c) => '<button>' + c.label + '</button>').join('') +
      '</div>',
  )
  const choices = $('.complaints')
  const more = document.createElement('details')
  more.innerHTML =
    '<summary>More problems (' +
    (choices.children.length - 8) +
    ')</summary><div class="complaints"></div>'
  more.lastChild.append(...[...choices.children].slice(8))
  choices.after(more)
  app.querySelectorAll('.complaints button').forEach((el, i) => {
    const { label, who, why, alternate, appeal } = rules.complaints[i]
    const explanation = Math.random() < 0.5 ? why : alternate
    function verdict(reviewed) {
      const title = (reviewed ? 'Verdict upheld — ' : 'Guilty — ') + who
      const text =
        '“' +
        label +
        '”\n\n' +
        (reviewed ? appeal : explanation) +
        '\n\nPersonal responsibility   0%\nIndependent witnesses   0\nPanel confidence   110%'
      finish(title, text, reviewed ? '' : button('again', 'Appeal verdict'), () => {
        if (!reviewed) $('#again').onclick = () => verdict(true)
        $('#retry').textContent = 'Pick another problem'
      })
    }
    el.onclick = () => verdict(false)
  })
}

function value() {
  split(
    studio(
      'How valuable is your attention? Set the sliders for a fictional lifetime appraisal. We made up every rate.',
    ),
    rules.assets.map(([name, max], i) => range(i, name, max, [4, 2, 5, 3, 1][i])).join('') +
      button('generate', 'Calculate my value →'),
  )
  sliders()
  $('#generate').onclick = () => {
    const { total, parts } = rules.value(rules.assets.map((_, i) => read(i)))
    const breakdown = [
      'Attention',
      'Retail temptation',
      'Smart home gossip',
      'Social connections',
      'Outrage inventory',
    ].map((s, i) => s + '　' + dollars(parts[i]))
    finish(
      'BREAKING — Local American valued at ' + dollars(total),
      'FICTIONAL LIFETIME AD REVENUE\n' +
        breakdown.join('\n') +
        '\n\nYour cut　$0.00\n' +
        (total
          ? 'Shareholders applaud. Local American receives a cookie.'
          : 'Please confirm you are not a houseplant.'),
    )
  }
}

function dinner() {
  const { seats, rules: checks, solution } = rules.dinner()
  let selected = null,
    moves = 0,
    hints = 0,
    drag = null

  split(
    '<div class="table"><div class="cloth">★ ★ ★<br>STATE<br>DINNER</div>' +
      rules.guests
        .map((_, i) => '<button class="seat" draggable="true" id="seat' + i + '"></button>')
        .join('') +
      '</div>' +
      '<div class="newsflash" role="status" aria-atomic="true"><small id="flash-label">BTNN　 /　 DINNER WATCH</small><p id="bulletin">Six CEOs arrive at the White House. Seven request the head of the table.</p></div>' +
      '<p class="deck">Tap two guests or drag to swap. Seats 6 and 1 are neighbors.</p>',
    '<small>FICTIONAL DINNER　 /　 PROTOCOL OFFICE</small><h2 id="count" aria-live="polite"></h2><div id="rules"></div><div class="buttons">' +
      button('serve', 'Serve dinner') +
      button('hint', 'Show a swap') +
      '</div><p class="note" id="tip" role="status"></p>',
  )
  const buttons = [...app.querySelectorAll('.seat')]
  function paint() {
    buttons.forEach((el, i) => {
      el.classList.remove('hint')
      el.setAttribute('aria-pressed', String(i === selected))
      el.innerHTML = '<small>SEAT ' + (i + 1) + '</small>' + rules.guests[seats[i]].replace(' ', '<br>')
    })
    const passed = checks.filter((r) => r.check(seats)).length
    $('#count').textContent = passed + ' of 6 requests met'
    $('#rules').innerHTML = checks
      .map(
        (r) =>
          '<p class="' +
          (r.check(seats) ? 'met' : '') +
          '"><b>' +
          (r.check(seats) ? '✓ ' : '○ ') +
          rules.guests[r.guest] +
          '</b>　“' +
          r.text +
          '”</p>',
      )
      .join('')
    $('#hint').hidden = passed === 6
    $('#tip').textContent =
      moves +
      ' swaps • ' +
      hints +
      ' hints. ' +
      (passed === 6
        ? 'Ready for the cameras!'
        : selected === null
          ? 'You can serve early and face the headlines.'
          : 'Now pick another seat.')
  }
  function swap(i, j) {
    if (i !== j) {
      const before = [...seats]
      ;[seats[i], seats[j]] = [seats[j], seats[i]]
      moves++
      broadcast('SWAP ' + moves, rules.dinnerNews(before, seats, $('#bulletin').textContent, moves))
    }
    selected = null
    paint()
  }
  buttons.forEach((el, i) => {
    el.onclick = () => {
      if (selected === null) {
        selected = i
        paint()
      } else swap(selected, i)
    }
    el.ondragstart = (e) => {
      drag = i
      e.dataTransfer.setData('text/plain', String(i))
    }
    el.ondragend = () => {
      drag = null
    }
    el.ondragover = (e) => e.preventDefault()
    el.ondrop = (e) => {
      e.preventDefault()
      if (drag !== null) swap(drag, i)
      drag = null
    }
  })
  $('#hint').onclick = () => {
    selected = null
    hints++
    paint()
    const i = seats.findIndex((v, j) => solution[j] !== v)
    const j = seats.indexOf(solution[i])
    buttons[i].classList.add('hint')
    buttons[j].classList.add('hint')
    $('#tip').textContent = 'Swap seats ' + (i + 1) + ' and ' + (j + 1) + '.'
  }
  $('#serve').onclick = () => {
    const passed = checks.filter((r) => r.check(seats)).length
    const headline = !checks[0].check(seats)
      ? 'Musk and Zuckerberg seated together. Staff removes forks.'
      : passed === 6
        ? 'Six CEOs eat dinner. Cable news loses three hours of programming.'
        : 'Seating dispute overshadows announcement of American chip factory.'
    const score = Math.max(0, Math.round((passed * 100) / 6) - hints * 3 - Math.max(0, moves - 5))
    finish(
      headline,
      'Diplomacy score   ' +
        score +
        '/100\n' +
        passed +
        '/6 requests met   •   ' +
        moves +
        ' swaps   •   ' +
        hints +
        ' hints\n\nClockwise from seat 1\n' +
        seats.map((id) => rules.guests[id]).join('  →  '),
    )
  }
  paint()
}
