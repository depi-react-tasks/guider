import puppeteer from 'puppeteer-core'
const BASE = process.argv[2]
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-gpu'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 950 })
page.on('console', m => { if (m.type() === 'error') console.log('PAGE ERROR:', m.text()) })
page.on('framenavigated', f => { if (f === page.mainFrame()) console.log('NAV ->', f.url()) })

await page.goto(BASE + '/', { waitUntil: 'networkidle2' })
await new Promise(r => setTimeout(r, 700))
await page.type('input[type=email]', 'maryam@example.com')
await page.type('input[type=password]', 'password123')
await page.click('form button.btn-primary')
await new Promise(r => setTimeout(r, 1200))
console.log('1 after login:', page.url(), 'flag=', await page.evaluate(() => localStorage.getItem('guider_token')))

// open the planner via the navbar link, like a user would
await page.evaluate(() => { const a=[...document.querySelectorAll('header a')].find(x=>x.innerText.trim()==='AI Planner'); a && a.click() })
await new Promise(r => setTimeout(r, 900))
console.log('2 planner:', page.url())

// step through all six questions
for (let step = 1; step <= 6; step++) {
  const clicked = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('main button, .card button')].filter(b => b.className.includes('rounded-card'))
    if (cards.length) { cards[0].click(); return true }
    return false
  })
  await new Promise(r => setTimeout(r, 400))
  const nextBtn = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Next question|Build my plan/.test(x.innerText))
    if (b) { b.click(); return b.innerText.trim() }
    return null
  })
  await new Promise(r => setTimeout(r, 700))
  console.log(`step ${step}: picked=${clicked} button=${nextBtn} url=${page.url()}`)
  if (page.url().includes('/login')) break
}
await page.screenshot({ path: '/downloads/bug-planner-end.png' })

// refresh on the planner
await page.goto(BASE + '/#/planner', { waitUntil: 'networkidle2' })
await new Promise(r => setTimeout(r, 700))
console.log('after direct link:', page.url(), 'navbar has login?', await page.evaluate(() => document.querySelector('header').innerText.includes('Log in')))
await page.reload({ waitUntil: 'networkidle2' })
await new Promise(r => setTimeout(r, 700))
console.log('after reload:', page.url(), 'navbar has login?', await page.evaluate(() => document.querySelector('header').innerText.includes('Log in')))
await browser.close()
