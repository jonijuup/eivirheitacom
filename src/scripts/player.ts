// The floating player: a timecode with data-t plays the episode from that moment in the small player
// instead of opening YouTube. A modifier key or a middle click still opens the link, and so does the
// page without JavaScript. While it plays, the chapter on screen is marked in the list.

type YTPlayer = {
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  playVideo(): void;
  pauseVideo(): void;
  getCurrentTime(): number;
};

type YTNamespace = {
  Player: new (el: HTMLElement, options: object) => YTPlayer;
};

/** The page's window, with what YouTube's API script puts on it. */
const w = window as Window & { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void };

const PLAYING = 1;
const box = document.querySelector<HTMLElement>("[data-player]");

if (box) {
  // Out of <main>, whose stacking keeps everything in it under the prompt line and the function keys.
  document.body.append(box);
  const videoId = box.dataset.video ?? "";
  const mount = box.querySelector<HTMLElement>("[data-mount]")!;
  const now = box.querySelector<HTMLElement>("[data-now]")!;
  const open = box.querySelector<HTMLAnchorElement>("[data-open]")!;
  const chapters = [...document.querySelectorAll<HTMLAnchorElement>(".chapters a[data-t]")].map((a) => ({
    time: Number(a.dataset.t),
    li: a.closest("li")!,
    title: a.nextElementSibling?.textContent?.trim() ?? "",
  }));

  const bar = box.querySelector<HTMLElement>("[data-drag]")!;
  let player: Promise<YTPlayer> | null = null;
  let timer = 0;

  /** YouTube's player API, loaded the first time it is needed. */
  const api = () =>
    new Promise<YTNamespace>((resolve) => {
      if (w.YT?.Player) return resolve(w.YT);
      const previous = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(w.YT!);
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.append(script);
      }
    });

  const create = (start: number) =>
    api().then(
      (YT) =>
        new Promise<YTPlayer>((resolve) => {
          new YT.Player(mount, {
            host: "https://www.youtube-nocookie.com",
            videoId,
            width: "100%",
            height: "100%",
            playerVars: { start: Math.floor(start), autoplay: 1, playsinline: 1, rel: 0 },
            events: {
              onReady: (e: { target: YTPlayer }) => {
                e.target.playVideo();
                resolve(e.target);
              },
              onStateChange: (e: { data: number }) => follow(e.data === PLAYING),
            },
          });
        }),
    );

  /** Marks the chapter at a moment, and points "open in YouTube" there. */
  const mark = (t: number) => {
    const current = [...chapters].reverse().find((c) => c.time <= t + 0.5);
    for (const c of chapters) c.li.toggleAttribute("data-playing", c === current);
    now.textContent = current?.title ?? "";
    const url = new URL(open.href);
    url.searchParams.set("t", `${Math.floor(t)}s`);
    open.href = url.href;
  };

  function follow(playing: boolean) {
    clearInterval(timer);
    if (!playing || !player) return;
    const tick = () => player!.then((p) => mark(p.getCurrentTime()));
    tick();
    timer = window.setInterval(tick, 1000);
  }

  function play(t: number) {
    box!.hidden = false;
    restore();
    mark(t);
    if (!player) {
      player = create(t);
      return;
    }
    player.then((p) => {
      p.seekTo(t, true);
      p.playVideo();
    });
  }

  function close() {
    if (box!.hidden) return;
    box!.hidden = true;
    follow(false);
    player?.then((p) => p.pauseVideo());
    for (const c of chapters) c.li.removeAttribute("data-playing");
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-t]");
    if (!link || !videoId) return;
    // A link within the page (the transcript's stamps) still goes there; a YouTube link stays put.
    if (!link.getAttribute("href")?.startsWith("#")) event.preventDefault();
    play(Number(link.dataset.t));
  });

  // --- Dragging: by the bar, kept on screen, remembered between pages ---------------------------

  const STORE = "eivirheita:player";
  const MARGIN = 8;

  /** The room between the prompt line and the function keys. */
  const room = () => ({
    top: (document.querySelector(".top .wrap")?.getBoundingClientRect().bottom ?? 0) + MARGIN,
    bottom: (document.querySelector(".keys .wrap")?.getBoundingClientRect().top ?? innerHeight) - MARGIN,
  });

  /** Puts the player at a point, kept inside that room. */
  const place = (x: number, y: number) => {
    const r = box.getBoundingClientRect();
    const { top: minTop, bottom } = room();
    const left = Math.round(Math.min(Math.max(MARGIN, x), innerWidth - r.width - MARGIN));
    const top = Math.round(Math.max(minTop, Math.min(y, bottom - r.height)));
    Object.assign(box.style, { left: `${left}px`, top: `${top}px`, right: "auto", bottom: "auto" });
    return { left, top };
  };

  /** Back to the corner the stylesheet gives it. */
  const reset = () => {
    box.style.cssText = "";
    localStorage.removeItem(STORE);
  };

  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "null") as { left: number; top: number } | null;
      if (saved) place(saved.left, saved.top);
    } catch {
      reset();
    }
  }

  bar.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || (event.target as Element).closest(".tool")) return;
    event.preventDefault();
    const r = box.getBoundingClientRect();
    const dx = event.clientX - r.left;
    const dy = event.clientY - r.top;
    // On a phone the width comes from both edges; hold it while the player moves.
    box.style.width = `${r.width}px`;
    box.classList.add("dragging");
    bar.setPointerCapture(event.pointerId);
    let at = { left: r.left, top: r.top };
    const move = (e: PointerEvent) => (at = place(e.clientX - dx, e.clientY - dy));
    const end = () => {
      box.classList.remove("dragging");
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", end);
      bar.removeEventListener("pointercancel", end);
      localStorage.setItem(STORE, JSON.stringify(at));
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  });

  bar.addEventListener("dblclick", (event) => {
    if (!(event.target as Element).closest(".tool")) reset();
  });

  // A smaller window must not leave the player outside it.
  addEventListener("resize", () => {
    if (!box.hidden && box.style.left) place(parseFloat(box.style.left), parseFloat(box.style.top));
  });

  box.querySelector("[data-close]")!.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}
