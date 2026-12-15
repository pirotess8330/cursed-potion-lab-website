document
  .querySelectorAll<HTMLElement>("[data-lab-explorer]")
  .forEach((root) => {
    const image = root.querySelector<HTMLImageElement>(".lab-display img");
    root.querySelectorAll<HTMLButtonElement>("[data-lab]").forEach((button) =>
      button.addEventListener("click", () => {
        root
          .querySelectorAll("[data-lab]")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        if (image && button.dataset.src) {
          image.src = button.dataset.src;
          image.srcset = button.dataset.srcset || "";
          image.alt = button.dataset.alt || "Laboratory preview";
        }
        const gameplay=root.querySelector<HTMLImageElement>('.room-gameplay img');
        if(gameplay&&button.dataset.gameSrc){gameplay.src=button.dataset.gameSrc;gameplay.srcset='';}
        const title=root.querySelector<HTMLElement>('[data-room-title]');if(title)title.textContent=button.dataset.title||'';
        const description=root.querySelector<HTMLElement>('[data-room-description]');if(description)description.textContent=button.dataset.description||'';
        const link=root.querySelector<HTMLAnchorElement>('[data-room-link]');if(link&&button.dataset.href){link.href=button.dataset.href;link.textContent='Explore '+button.dataset.title;}
        if(button.dataset.accent)root.style.setProperty('--room-accent',button.dataset.accent);
        root.dataset.activeRoom = button.dataset.lab;
        const status = root.querySelector<HTMLElement>("[data-lab-status]");
        if (status) status.textContent = button.textContent + " preview shown.";
      }),
    );
  });
document.querySelectorAll<HTMLElement>("[data-gallery]").forEach((root) => {
  const dialog = root.querySelector<HTMLDialogElement>("dialog");
  const image = dialog?.querySelector("img");
  const caption = dialog?.querySelector("figcaption");
  let trigger: HTMLAnchorElement | null = null;
  root.querySelectorAll<HTMLAnchorElement>("[data-lightbox]").forEach((link) =>
    link.addEventListener("click", (e) => {
      if (!dialog || !image) return;
      e.preventDefault();
      trigger = link;
      image.src = link.href;
      image.alt = link.dataset.caption || "";
      if (caption) caption.textContent = image.alt;
      dialog.showModal();
    }),
  );
  dialog
    ?.querySelector("[data-close]")
    ?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("close", () => trigger?.focus());
});
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches;
const motion = document.querySelector<HTMLButtonElement>(
  "[data-motion-toggle]",
);
function paintMotion() {
  if (reduced.matches) paused = true;
  document.body.dataset.motion = paused ? "off" : "on";
  window.dispatchEvent(new Event("motionchange"));
  if (motion) {
    motion.disabled = reduced.matches;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = reduced.matches
      ? "Reduced motion is on"
      : paused
        ? "Resume animated effects"
        : "Pause animated effects";
  }
}
motion?.addEventListener("click", () => {
  paused = !paused;
  paintMotion();
});
reduced.addEventListener("change", (e) => {
  paused = e.matches;
  paintMotion();
});
paintMotion();
const topButton = document.querySelector<HTMLButtonElement>(".return-top");
if (topButton) {
  let pending = false;
  const update = () => {
    // Yield to content controls instead of covering them on narrow screens.
    // Compute the fixed footprint even while the button is hidden.
    const style = getComputedStyle(topButton);
    const right = innerWidth - parseFloat(style.right);
    const bottom = innerHeight - parseFloat(style.bottom);
    const left = right - parseFloat(style.width);
    const top = bottom - parseFloat(style.height);
    const obstructsControl = [...document.querySelectorAll<HTMLElement>(
      "main a, main button, main summary, main video, footer a, .familiar-acquisition",
    )].some((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 &&
        rect.left < right + 4 && rect.right > left - 4 &&
        rect.top < bottom + 4 && rect.bottom > top - 4;
    });
    // Keep a focused control available until focus moves away.
    topButton.hidden = document.activeElement !== topButton &&
      (scrollY < Math.max(400, innerHeight * 0.7) || obstructsControl);
    pending = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener("pageshow", update);
  window.addEventListener("resize", update);
  new ResizeObserver(update).observe(document.body);
  topButton.addEventListener("blur", update);
  topButton.addEventListener("click", () => {
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: reduced.matches ? "instant" : "smooth",
    });
  });
  update();
}
document.querySelectorAll<HTMLElement>("[data-youtube]").forEach((root) => {
  root.querySelector("[data-load-youtube]")?.addEventListener("click", () => {
    const id = root.dataset.youtube;
    if (!id || !/^[-\w]{11}$/.test(id)) return;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    frame.title = "Enchanted Potion Lab official gameplay teaser";
    frame.allow = "encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    root.replaceChildren(frame);
  });
});

// Original illustrated poses; supplied 10-second timing. No runtime game code.
document.querySelectorAll<HTMLElement>("[data-pip]").forEach((root) => {
  const poses = root.querySelector<HTMLElement>("[data-pip-poses]");
  if (!poses) return;
  const frames = [0, 1, 0, 2, 0],
    durations = [2400, 1600, 2200, 1600, 2200];
  let visible = false,
    step = 0,
    timer: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    clearTimeout(timer);
    root.dataset.animating = "false";
  };
  const advance = () => {
    poses.style.backgroundPosition = `${frames[step] * 50}% 0`;
    timer = setTimeout(() => {
      step = (step + 1) % frames.length;
      advance();
    }, durations[step]);
  };
  const sync = () => {
    stop();
    if (
      visible &&
      !document.hidden &&
      !reduced.matches &&
      document.body.dataset.motion === "on"
    ) {
      poses.style.backgroundImage = `url("${poses.dataset.strip}")`;
      root.dataset.animating = "true";
      step = 0;
      advance();
    }
  };
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      sync();
    },
    { threshold: 0.15 },
  ).observe(root);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("motionchange", sync);
  root.closest(".pip-portrait")?.addEventListener("pipremark", () => {
    if (
      !visible ||
      document.hidden ||
      reduced.matches ||
      document.body.dataset.motion !== "on"
    )
      return;
    clearTimeout(timer);
    poses.style.backgroundImage = `url("${poses.dataset.strip}")`;
    root.dataset.animating = "true";
    poses.style.backgroundPosition = "100% 0";
    timer = setTimeout(sync, 1600);
  });
});

// The short demonstrations are living illustrations, not a game simulation.
document.querySelectorAll<HTMLElement>("[data-living-clip]").forEach((root) => {
  const video = root.querySelector<HTMLVideoElement>("video");
  const button = root.querySelector<HTMLButtonElement>("[data-clip-toggle]");
  if (!video || !button) return;
  video.controls = false;
  video.muted = true;
  button.hidden = false;
  let visible = false,
    userPaused = false,
    plays = 0,
    timer: ReturnType<typeof setTimeout> | undefined;
  const paint = () => {
    const playing = !video.paused;
    button.textContent = playing ? "Pause magic" : "Play magic";
    button.setAttribute(
      "aria-label",
      `${playing ? "Pause" : "Play"} magic: ${video.getAttribute("aria-label")}`,
    );
    button.setAttribute("aria-pressed", String(playing));
  };
  const stop = () => {
    clearTimeout(timer);
    video.pause();
    paint();
  };
  const start = () => {
    video
      .play()
      .then(paint)
      .catch(() => paint());
  };
  const sync = () => {
    stop();
    if (
      visible &&
      !document.hidden &&
      !reduced.matches &&
      document.body.dataset.motion === "on" &&
      !userPaused
    ) {
      if (video.ended) video.currentTime = 0;
      start();
    }
  };
  button.addEventListener("click", () => {
    if (!video.paused) {
      userPaused = true;
      stop();
    } else {
      userPaused = false;
      plays = 0;
      if (video.ended) video.currentTime = 0;
      start();
    }
  });
  video.addEventListener("play", paint);
  video.addEventListener("pause", paint);
  video.addEventListener("ended", () => {
    paint();
    plays++;
    if (
      visible &&
      !document.hidden &&
      !userPaused &&
      !reduced.matches &&
      document.body.dataset.motion === "on"
    ) {
      timer = setTimeout(
        () => {
          video.currentTime = 0;
          start();
        },
        plays < 2 ? 1000 : 8000,
      );
    }
  });
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      plays = 0;
      sync();
    },
    { threshold: 0.3 },
  ).observe(root);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("motionchange", sync);
  paint();
});
document
  .querySelectorAll<HTMLButtonElement>("[data-creature]")
  .forEach((button, index) => {
    button.addEventListener("click", () => {
      const active = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute(
        "aria-label",
        `${active ? "Not telling. Yet." : "Who’s in there?"} Mystery companion ${index + 1}`,
      );
    });
  });

// Pause the inexpensive decorative lights too when their scene is offscreen.
document.querySelectorAll<HTMLElement>(".motes").forEach((root) => {
  new IntersectionObserver((entries) => {
    root.dataset.visible = String(entries[0].isIntersecting);
  }).observe(root);
});

// Anonymous silhouettes only. Supplied poses, quiet staggered web timing.
document
  .querySelectorAll<HTMLElement>("[data-creature]")
  .forEach((root, index) => {
    const strip = root.querySelector<HTMLElement>("[data-mystery-poses]");
    if (!strip) return;
    const frames = [0, 1, 0, 2, 0],
      durations = [4200, 1400, 3000, 1400, 3000];
    let visible = false,
      step = 0,
      timer: ReturnType<typeof setTimeout> | undefined;
    const stop = () => {
      clearTimeout(timer);
      root.dataset.mysteryAnimating = "false";
    };
    const advance = () => {
      strip.style.backgroundPosition = `${frames[step] * 50}% 0`;
      timer = setTimeout(() => {
        step = (step + 1) % frames.length;
        advance();
      }, durations[step]);
    };
    const sync = () => {
      stop();
      if (
        visible &&
        !document.hidden &&
        !reduced.matches &&
        document.body.dataset.motion === "on"
      ) {
        strip.style.backgroundImage = `url("${strip.dataset.strip}")`;
        root.dataset.mysteryAnimating = "true";
        step = 0;
        strip.style.backgroundPosition = "0% 0";
        timer = setTimeout(advance, index * 650);
      }
    };
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        sync();
      },
      { threshold: 0.3 },
    ).observe(root);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("motionchange", sync);
  });

const pipRemarks = [
  "A little sparkle goes a long way.",
  "That looks almost intentional.",
  "A perfectly respectable amount of sparkle.",
];
document
  .querySelectorAll<HTMLButtonElement>("[data-pip-remark]")
  .forEach((button) => {
    let index = 0;
    button.addEventListener("click", () => {
      index = (index + 1) % pipRemarks.length;
      const quote = button.querySelector("[data-pip-says]");
      if (quote) quote.textContent = pipRemarks[index];
      button.dispatchEvent(new CustomEvent("pipremark", { bubbles: true }));
    });
  });

// Native dialog supplies focus trapping, Escape and an inert background.
const menu=document.querySelector<HTMLDialogElement>('#site-menu');
const menuToggle=document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
if(menu && menuToggle){
 menuToggle.hidden=false;
 menuToggle.addEventListener('click',()=>{menu.showModal();menuToggle.setAttribute('aria-expanded','true');});
 menu.querySelector('[data-menu-close]')?.addEventListener('click',()=>menu.close());
 menu.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const controls=[...menu.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')].filter(e=>e.getClientRects().length);
  const first=controls[0],last=controls.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
 });
 menu.addEventListener('close',()=>{menuToggle.setAttribute('aria-expanded','false');if(menuToggle.getClientRects().length)menuToggle.focus({preventScroll:true});else document.querySelector<HTMLAnchorElement>('.desktop-nav a')?.focus({preventScroll:true});});
 menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();}});
 matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches&&menu.open)menu.close();});
}

// Read-only artwork inspection. No game state, purchases or simulated room placement.
const artworkDialogs = document.querySelectorAll<HTMLDialogElement>('[data-object-dialog]');
const objectTriggers = new Map<HTMLDialogElement, HTMLElement>();
function showArtwork(dialog: HTMLDialogElement, trigger: HTMLElement) {
  const art = dialog.querySelector<HTMLElement>('[data-object-image]');
  if (!art || !trigger.dataset.art) return;
  const image = document.createElement('img');
  image.src = trigger.dataset.art;
  image.alt = trigger.dataset.name || 'Game artwork';
  image.width = Number(trigger.dataset.width) || 512;
  image.height = Number(trigger.dataset.height) || 512;
  image.decoding = 'async';
  art.replaceChildren(image);
  for (const [selector, value] of [
    ['[data-object-title]', trigger.dataset.name],
    ['[data-object-description]', trigger.dataset.description],
    ['[data-object-kind]', trigger.dataset.kind],
  ]) {
    const node = dialog.querySelector<HTMLElement>(selector!);
    if (node) node.textContent = value || '';
  }
  for(const [selector,key,label] of [['[data-object-greet]','greeting','Show greeting pose'],['[data-object-celebrate]','celebration','Show celebration pose']]){
    const button=dialog.querySelector<HTMLButtonElement>(selector!);
    if(button){button.hidden=!trigger.dataset[key!];button.dataset.rest=trigger.dataset.art;button.dataset.pose=trigger.dataset[key!]||'';button.dataset.label=label;button.textContent=label!;button.setAttribute('aria-pressed','false');}
  }
  objectTriggers.set(dialog, trigger);
  dialog.showModal();
}
artworkDialogs.forEach(dialog => {
  dialog.querySelector('[data-object-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => objectTriggers.get(dialog)?.focus());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r=dialog.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const nodes = [...dialog.querySelectorAll<HTMLElement>('button:not([hidden]),a[href]')].filter(x => !x.hasAttribute('disabled'));
    const first=nodes[0],last=nodes.at(-1);
    if (e.shiftKey && document.activeElement===first) { e.preventDefault();last?.focus(); }
    else if (!e.shiftKey && document.activeElement===last) { e.preventDefault();first?.focus(); }
  });
  dialog.querySelectorAll<HTMLButtonElement>('[data-object-greet],[data-object-celebrate]').forEach(button=>button.addEventListener('click',()=>{
    const image=dialog.querySelector<HTMLImageElement>('[data-object-image] img');
    if(!image||!button.dataset.pose)return;
    const active=button.getAttribute('aria-pressed')!=='true';
    dialog.querySelectorAll<HTMLButtonElement>('[data-object-greet],[data-object-celebrate]').forEach(other=>{other.setAttribute('aria-pressed','false');other.textContent=other.dataset.label||'';});
    image.src=(active?button.dataset.pose:button.dataset.rest)!;
    button.setAttribute('aria-pressed',String(active));
    button.textContent=active?'Show resting pose':button.dataset.label!;
  }));
});
document.querySelectorAll<HTMLElement>('[data-object-open]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const dialog=document.getElementById(trigger.dataset.objectOpen!) as HTMLDialogElement|null;
    if (dialog) showArtwork(dialog,trigger);
  });
});
document.querySelectorAll<HTMLElement>('[data-curiosity-display]').forEach(root => {
  const buttons=[...root.querySelectorAll<HTMLButtonElement>('[data-curiosity-choice]')];
  const open=root.querySelector<HTMLButtonElement>('[data-display-open]');
  let selected=buttons[0];
  const select=(button:HTMLButtonElement) => {
    selected=button;
    const status=root.querySelector<HTMLElement>('[data-curiosity-status]');
    if(status)status.textContent=`Now displaying ${button.dataset.name}. ${button.dataset.kind}.`;
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
    const image=root.querySelector<HTMLImageElement>('[data-display-art] img');
    if(image){image.src=button.dataset.art!;image.removeAttribute('srcset');image.alt=button.dataset.name!;image.width=Number(button.dataset.width);image.height=Number(button.dataset.height);}
    for(const [selector,value]of [['[data-display-title]',button.dataset.name],['[data-display-description]',button.dataset.description],['[data-display-kind]',button.dataset.kind]]){
      const node=root.querySelector<HTMLElement>(selector!);if(node)node.textContent=value||'';
    }
  };
  buttons.forEach(button => button.addEventListener('click',event=>{
    select(button);
    // On touch-sized layouts, inspect immediately instead of updating art above the viewport.
    if(event.detail>0 && window.matchMedia('(max-width:760px)').matches){
      const dialog=root.closest('section')?.querySelector<HTMLDialogElement>('[data-object-dialog]');
      if(dialog)showArtwork(dialog,button);
    }
  }));
  open?.addEventListener('click',()=>{
    const dialog=root.closest('section')?.querySelector<HTMLDialogElement>('[data-object-dialog]');
    if(dialog&&selected){showArtwork(dialog,selected);objectTriggers.set(dialog,open);}
  });
});
