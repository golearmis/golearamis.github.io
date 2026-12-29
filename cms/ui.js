/* Vanilla JS admin UI for the local-only CMS service. */
const TABS = {
  products: { file: 'products', dir: 'products', label: 'Products' },
  categories: { file: 'categories', dir: 'categories', label: 'Categories' },
  flowers: { file: 'wizard', key: 'flowers', dir: 'flowers', label: 'Wizard flowers' },
  wrappings: { file: 'wizard', key: 'wrappings', dir: 'wrappings', label: 'Wrappings' },
  decorations: { file: 'wizard', key: 'decorations', dir: 'decorations', label: 'Decorations' },
  settings: { file: 'settings', label: 'Settings' },
}

let data = null
let images = []
let tab = 'products'
let editor = null // { mode, item, pendingImage }
const $ = (s) => document.querySelector(s)
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const localized = (obj) =>
  obj ? `${obj.fa || '—'} / ${obj.en || '—'}` : '—'

function status(msg, ok = true) {
  const el = $('#status')
  el.textContent = msg
  el.className = `status ${ok ? 'ok' : 'err'}`
}

async function api(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`)
  return body
}

async function load() {
  const [d, i] = await Promise.all([
    api('/api/data'),
    api('/api/images'),
  ])
  data = d
  images = i.images
}

function listForTab(t) {
  const cfg = TABS[t]
  if (t === 'settings') return null
  return cfg.key ? data[cfg.file][cfg.key] : data[cfg.file]
}

function imagesForDir(dirKey) {
  return images.filter((i) => i.dirKey === dirKey)
}

function renderTabs() {
  $('#tabs').innerHTML = Object.entries(TABS)
    .map(
      ([key, cfg]) =>
        `<button type="button" data-tab="${key}" aria-selected="${tab === key}">${cfg.label}</button>`,
    )
    .join('')
  $('#tabs').onclick = (e) => {
    const btn = e.target.closest('[data-tab]')
    if (!btn) return
    tab = btn.dataset.tab
    editor = null
    status('')
    render()
  }
}

function renderList() {
  const cfg = TABS[tab]
  const list = listForTab(tab)
  if (tab === 'settings') {
    return `<section class="panel">
      <div class="panel-head"><h2>${cfg.label}</h2></div>
      <p class="hint">Edit <code>src/data/settings.json</code> in the form on the right. The WhatsApp number is the single central ordering configuration.</p>
      <div class="item-row">
        <div class="info">
          <strong>${esc(localized(data.settings.storeName))}</strong>
          <small>WhatsApp: ${esc(data.settings.whatsappNumber || 'not set yet')}</small>
        </div>
      </div>
    </section>`
  }
  const rows = list
    .map(
      (item, idx) => `
      <div class="item-row">
        <img src="${esc(item.mainImage || item.image || '')}" alt="" />
        <div class="info">
          <strong>${esc(localized(item.name))}</strong>
          <small>${esc(item.slug || item.id)}</small>
        </div>
        <div class="actions">
          <button type="button" class="btn" data-edit="${idx}">Edit</button>
          <button type="button" class="btn danger" data-del="${idx}">Delete</button>
        </div>
      </div>`,
    )
    .join('')

  return `<section class="panel">
    <div class="panel-head">
      <h2>${cfg.label}</h2>
      <button type="button" class="btn primary" id="add-item">+ Add</button>
    </div>
    <div class="item-list">${rows || '<p class="hint">No entries yet.</p>'}</div>
  </section>`
}

function fieldHtml(label, name, value, opts = {}) {
  const tag = opts.textarea
    ? `<textarea name="${name}" rows="${opts.rows || 3}" placeholder="${esc(opts.placeholder || '')}">${esc(value)}</textarea>`
    : `<input name="${name}" type="text" value="${esc(value)}" placeholder="${esc(opts.placeholder || '')}" />`
  return `<div class="field"><label>${esc(label)}</label>${tag}</div>`
}

function bilingualFields(label, prefix, obj = {}, textarea = false) {
  return `<div class="bilingual">
    ${fieldHtml(`${label} — فارسی`, `${prefix}.fa`, obj?.fa || '', { textarea })}
    ${fieldHtml(`${label} — English`, `${prefix}.en`, obj?.en || '', { textarea })}
  </div>`
}

function imageBlock(currentPath, dirKey) {
  const choices = imagesForDir(dirKey)
  const selected = editor?.pendingImage
    ? editor.pendingImage.dataUrl
    : currentPath
  return `
    <div class="preview" id="image-preview">
      <img src="${esc(selected)}" alt="Preview" />
      <div>
        <strong>Image preview</strong><br />
        <small id="image-path">${esc(editor?.pendingImage ? editor.pendingImage.name : currentPath || 'None')}</small>
      </div>
    </div>
    <div class="field">
      <label>Upload replacement / new image (WebP, JPG or PNG, max 10 MB)</label>
      <input id="image-file" type="file" accept="image/webp,image/jpeg,image/png" />
    </div>
    ${currentPath || choices.length ? `
    <div class="field">
      <label>Or choose an existing image</label>
      <select id="image-select">
        <option value="">— keep / pick —</option>
        ${choices.map((c) => `<option value="${esc(c.path)}" ${c.path === currentPath ? 'selected' : ''}>${esc(c.path)}</option>`).join('')}
      </select>
    </div>` : ''}
  `
}

function renderEditor() {
  const cfg = TABS[tab]
  const isSettings = tab === 'settings'
  if (isSettings) editor = { mode: 'edit', item: structuredClone(data.settings), pendingImage: null }
  if (!editor) return '<section class="panel"><p class="hint">Select an item to edit or click “+ Add”.</p></section>'
  const item = editor.item

  let fields = ''
  if (isSettings) {
    fields = `
      <p class="hint">WhatsApp number: digits only with country code (e.g. 989XXXXXXXXXX). Optional Telegram URL is used as a direct shop link; when empty, Telegram opens the share dialog with the prepared message.</p>
      ${fieldHtml('WhatsApp number (digits only)', 'whatsappNumber', item.whatsappNumber || '')}
      ${bilingualFields('Store name', 'storeName', item.storeName)}
      ${fieldHtml('Instagram URL', 'instagramUrl', item.instagramUrl)}
      ${fieldHtml('Telegram URL (optional)', 'telegramUrl', item.telegramUrl || '')}
      ${fieldHtml('Google Maps URL', 'mapsUrl', item.mapsUrl)}
    `
  } else {
    const dirKey = cfg.dir
    const mainImage = item.mainImage || item.image || ''
    fields = `
      <div class="bilingual">
        ${fieldHtml('ID', 'id', item.id || '')}
        ${fieldHtml('Slug', 'slug', item.slug || '')}
      </div>
      ${bilingualFields('Name', 'name', item.name)}
      ${
        tab === 'products'
          ? `${bilingualFields('Short description', 'shortDescription', item.shortDescription, true)}
             ${bilingualFields('Full description', 'description', item.description, true)}`
          : `${bilingualFields('Description', 'description', item.description, true)}`
      }
      ${
        tab === 'products'
          ? `<div class="field">
               <label>Category</label>
               <select name="categoryId">
                 ${data.categories.map((c) => `<option value="${esc(c.id)}" ${c.id === item.categoryId ? 'selected' : ''}>${esc(localized(c.name))}</option>`).join('')}
               </select>
             </div>
             ${fieldHtml('Tags (comma-separated)', 'tags', (item.tags || []).join(', '))}
             ${fieldHtml('Related product IDs (comma-separated)', 'relatedProductIds', (item.relatedProductIds || []).join(', '))}
             ${bilingualFields('Customization instructions (optional)', 'customizationInstructions', item.customizationInstructions, true)}`
          : ''
      }
      <p class="hint">Filename stays the same when replacing an image; new images get predictable names like <code>${dirKey === 'products' ? 'product_…' : dirKey === 'categories' ? 'category_…' : 'wizard_' + dirKey + '_…'}</code>.</p>
      ${imageBlock(mainImage, dirKey)}
      ${
        tab === 'products'
          ? `<div class="field">
               <label>Additional product photos</label>
               <div class="item-list">
                 ${imagesForDir('products').map((im) => `
                   <label class="checkbox">
                     <input type="checkbox" name="extraImage" value="${esc(im.path)}"
                       ${(item.images || []).includes(im.path) && im.path !== mainImage ? 'checked' : ''} />
                     ${esc(im.path)}
                   </label>`).join('')}
               </div>
             </div>`
          : ''
      }
      <label class="checkbox">
        <input type="checkbox" name="sample" ${item.sample ? 'checked' : ''} />
        Mark as design sample (shown as a badge on the public site)
      </label>
    `
  }

  return `<section class="panel">
    <div class="panel-head">
      <h2>${editor.mode === 'add' ? 'Add' : 'Edit'} — ${cfg.label}</h2>
      <button type="button" class="btn" id="cancel-edit">Cancel</button>
    </div>
    <form id="editor-form">
      ${fields}
      <div class="form-actions">
        <button type="submit" class="btn primary">Save to repository files</button>
      </div>
    </form>
  </section>`
}

function val(form, key) {
  const el = form.elements.namedItem(key)
  return el ? el.value.trim() : ''
}

function collect(form) {
  const item = {
    id: val(form, 'id'),
    slug: val(form, 'slug'),
    name: { fa: val(form, 'name.fa'), en: val(form, 'name.en') },
    description: { fa: val(form, 'description.fa'), en: val(form, 'description.en') },
  }
  const current = editor.item
  const mainImage = editor.pendingImage
    ? current.mainImage || current.image || ''
    : $('#image-select')?.value || current.mainImage || current.image || ''

  if (tab === 'products') {
    Object.assign(item, {
      categoryId: val(form, 'categoryId'),
      shortDescription: {
        fa: val(form, 'shortDescription.fa'),
        en: val(form, 'shortDescription.en'),
      },
      mainImage,
      images: [mainImage],
      tags: val(form, 'tags').split(',').map((s) => s.trim()).filter(Boolean),
      sample: form.elements.namedItem('sample')?.checked ?? false,
    })
    const extras = Array.from(form.querySelectorAll('input[name="extraImage"]:checked'))
      .map((x) => x.value)
      .filter((p) => p !== mainImage)
    item.images.push(...extras)
    const rel = val(form, 'relatedProductIds')
    if (rel) item.relatedProductIds = rel.split(',').map((s) => s.trim()).filter(Boolean)
    const ci = {
      fa: val(form, 'customizationInstructions.fa'),
      en: val(form, 'customizationInstructions.en'),
    }
    if (ci.fa || ci.en) item.customizationInstructions = ci
  } else {
    item.image = mainImage
    item.sample = form.elements.namedItem('sample')?.checked ?? false
  }
  return item
}

function bindEditor() {
  const fileInput = $('#image-file')
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0]
      if (!file) return
      if (file.size > 10 * 1024 * 1024) {
        status('Image is larger than 10 MB', false)
        return
      }
      const reader = new FileReader()
      reader.onload = () => {
        editor.pendingImage = { dataUrl: reader.result, name: file.name }
        $('#image-preview img').src = reader.result
        $('#image-path').textContent = `${file.name} (preview before saving)`
      }
      reader.readAsDataURL(file)
    })
  }
  $('#image-select')?.addEventListener('change', (e) => {
    if (!e.target.value) return
    editor.pendingImage = null
    $('#image-preview img').src = e.target.value
    $('#image-path').textContent = e.target.value
  })
  $('#cancel-edit')?.addEventListener('click', () => {
    editor = null
    render()
  })
  $('#editor-form')?.addEventListener('submit', save)
}

async function save(e) {
  e.preventDefault()
  try {
    const form = $('#editor-form')
    const cfg = TABS[tab]
    status('Saving…')
    if (tab === 'settings') {
      const settings = {
        whatsappNumber: val(form, 'whatsappNumber').replace(/\D/g, ''),
        storeName: {
          fa: val(form, 'storeName.fa'),
          en: val(form, 'storeName.en'),
        },
        instagramUrl: val(form, 'instagramUrl'),
        telegramUrl: val(form, 'telegramUrl'),
        mapsUrl: val(form, 'mapsUrl'),
      }
      await api('/api/data/settings', { method: 'PUT', body: JSON.stringify(settings) })
    } else {
      const item = collect(form)
      const list = listForTab(tab).slice()
      const original = editor.mode === 'edit' ? editor.item : null

      if (editor.pendingImage) {
        const uploaded = await api('/api/images', {
          method: 'POST',
          body: JSON.stringify({
            dirKey: cfg.dir,
            dataUrl: editor.pendingImage.dataUrl,
            originalName: editor.pendingImage.name,
            slugHint: item.slug,
            replace: editor.mode === 'edit' ? item.mainImage || item.image : undefined,
          }),
        })
        if (tab === 'products') {
          item.mainImage = uploaded.path
          item.images = Array.from(new Set([uploaded.path, ...item.images.filter((p) => p !== original?.mainImage)]))
        } else {
          item.image = uploaded.path
        }
      } else if (editor.mode === 'add' && !(item.mainImage || item.image)) {
        throw new Error('Please upload or choose an image')
      }

      if (editor.mode === 'edit') {
        const idx = list.findIndex((x) => x.id === original.id)
        list[idx] = item
      } else {
        list.push(item)
      }

      if (cfg.key) {
        const wizard = { ...data.wizard, [cfg.key]: list }
        await api('/api/data/wizard', { method: 'PUT', body: JSON.stringify(wizard) })
      } else {
        await api(`/api/data/${cfg.file}`, { method: 'PUT', body: JSON.stringify(list) })
      }
    }
    editor = null
    await load()
    render()
    status('Saved. Review changes with `git diff`, then commit and push.', true)
  } catch (err) {
    status(err.message, false)
  }
}

function bindList() {
  $('#add-item')?.addEventListener('click', () => {
    editor = { mode: 'add', item: { sample: true, images: [], tags: [] }, pendingImage: null }
    render()
  })
}

$('#content').addEventListener('click', async (e) => {
    const edit = e.target.closest('[data-edit]')
    if (edit) {
      const item = listForTab(tab)[Number(edit.dataset.edit)]
      editor = { mode: 'edit', item: structuredClone(item), pendingImage: null }
      render()
      return
    }
    const del = e.target.closest('[data-del]')
    if (del) {
      const list = listForTab(tab)
      const item = list[Number(del.dataset.del)]
      if (!confirm(`Delete "${localized(item.name)}"? Image files are kept on disk.`)) return
      try {
        const cfg = TABS[tab]
        const next = list.filter((_, i) => i !== Number(del.dataset.del))
        if (cfg.key) {
          await api('/api/data/wizard', {
            method: 'PUT',
            body: JSON.stringify({ ...data.wizard, [cfg.key]: next }),
          })
        } else {
          await api(`/api/data/${cfg.file}`, {
            method: 'PUT',
            body: JSON.stringify(next),
          })
        }
        editor = null
        await load()
        render()
        status('Deleted. Review with `git diff`.', true)
      } catch (err) {
        status(err.message, false)
      }
    }
})

function render() {
  renderTabs()
  $('#content').innerHTML = `<div class="layout">${renderList()}${renderEditor()}</div>`
  bindList()
  bindEditor()
}

load()
  .then(() => render())
  .catch((err) => status(`Cannot reach local CMS service: ${err.message}`, false))
