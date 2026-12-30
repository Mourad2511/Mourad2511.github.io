// Toucher une notification ramène à l'appli, sur le bon écran.
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const path = event.notification.data?.path ?? '/app'
  // L'appli peut vivre dans un sous-dossier : « https://exemple.fr/jorny/ ».
  const root = new URL(self.registration.scope).pathname.replace(/\/$/, '')
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(async (list) => {
      const open = list.find((c) => new URL(c.url).pathname.startsWith(`${root}/app`))
      if (!open) return self.clients.openWindow(root + path)
      await open.focus()
      open.postMessage({ type: 'open', path })
    }),
  )
})
