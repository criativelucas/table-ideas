// Parte do service worker que recebe os avisos de prazo.
self.addEventListener("push", (event) => {
  const { title, body, tag } = event.data?.json() ?? { title: "Table Ideas", body: "", tag: "hoje" };
  event.waitUntil(self.registration.showNotification(title, { body, tag, icon: "icon-192.png", badge: "icon-192.png", data: tag }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  // Só o trecho depois do # muda: não recarrega nem interrompe quem está escrevendo.
  const url = new URL(event.notification.data === "semana" ? "#resumo" : "#hoje", self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then(async ([open]) => {
      if (!open) return self.clients.openWindow(url);
      await open.focus();
      return open.navigate(url).catch(() => null);
    }),
  );
});
