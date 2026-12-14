export interface KeyActions {
  enabled: () => boolean;
  openItemLink: () => void;
  toggleReadability: () => void;
  toggleItemRead: () => void;
  toggleItemStarred: () => void;
  markAllRead: () => void;
  nextItem: () => void;
  prevItem: () => void;
  nextFeed: () => void;
  prevFeed: () => void;
  closeItem: () => void;
  showShortcuts: () => void;
  showAll: () => void;
  showUnread: () => void;
  showStarred: () => void;
  reload: () => void;
}

export function setupKeybindings(actionsRef: { current: KeyActions }) {
  const scrollContent = (direction: number) => {
    const padding = 40;
    const scroll = document.querySelector(".content");
    if (!scroll) return;

    const height = scroll.getBoundingClientRect().height;
    const newpos = scroll.scrollTop + (height - padding) * direction;

    scroll.scrollTo({ top: newpos, left: 0, behavior: "smooth" });
  };

  const focusSearch = () => {
    document.getElementById("searchbar")?.focus();
  };

  const shortcutFunctions = {
    openItemLink: () => actionsRef.current.openItemLink(),
    toggleReadability: () => actionsRef.current.toggleReadability(),
    toggleItemRead: () => actionsRef.current.toggleItemRead(),
    markAllRead: () => actionsRef.current.markAllRead(),
    toggleItemStarred: () => actionsRef.current.toggleItemStarred(),
    focusSearch,
    nextItem: () => actionsRef.current.nextItem(),
    previousItem: () => actionsRef.current.prevItem(),
    nextFeed: () => actionsRef.current.nextFeed(),
    previousFeed: () => actionsRef.current.prevFeed(),
    scrollForward: () => scrollContent(+1),
    scrollBackward: () => scrollContent(-1),
    closeItem: () => actionsRef.current.closeItem(),
    showShortcuts: () => actionsRef.current.showShortcuts(),
    showAll: () => actionsRef.current.showAll(),
    showUnread: () => actionsRef.current.showUnread(),
    showStarred: () => actionsRef.current.showStarred(),
    reload: () => actionsRef.current.reload(),
  };

  const keybindings: Record<string, () => void> = {
    o: shortcutFunctions.openItemLink,
    i: shortcutFunctions.toggleReadability,
    m: shortcutFunctions.toggleItemRead,
    r: shortcutFunctions.reload,
    R: shortcutFunctions.markAllRead,
    s: shortcutFunctions.toggleItemStarred,
    "/": shortcutFunctions.focusSearch,
    j: shortcutFunctions.nextItem,
    k: shortcutFunctions.previousItem,
    n: shortcutFunctions.nextFeed,
    p: shortcutFunctions.previousFeed,
    f: shortcutFunctions.scrollForward,
    b: shortcutFunctions.scrollBackward,
    q: shortcutFunctions.closeItem,
    "?": shortcutFunctions.showShortcuts,
    "1": shortcutFunctions.showUnread,
    "2": shortcutFunctions.showStarred,
    "3": shortcutFunctions.showAll,
  };

  const codebindings: Record<string, () => void> = {
    KeyO: shortcutFunctions.openItemLink,
    KeyI: shortcutFunctions.toggleReadability,
    KeyS: shortcutFunctions.toggleItemStarred,
    Slash: shortcutFunctions.focusSearch,
    KeyJ: shortcutFunctions.nextItem,
    KeyK: shortcutFunctions.previousItem,
    KeyN: shortcutFunctions.nextFeed,
    KeyP: shortcutFunctions.previousFeed,
    KeyF: shortcutFunctions.scrollForward,
    KeyB: shortcutFunctions.scrollBackward,
    KeyQ: shortcutFunctions.closeItem,
    Digit1: shortcutFunctions.showUnread,
    Digit2: shortcutFunctions.showStarred,
    Digit3: shortcutFunctions.showAll,
  };

  function isTextBox(element: Element) {
    const tagName = element.tagName.toLowerCase();
    // Input elements that aren't text
    const inputBlocklist = [
      "button",
      "checkbox",
      "color",
      "file",
      "hidden",
      "image",
      "radio",
      "range",
      "reset",
      "submit",
    ];

    return (
      tagName === "textarea" ||
      (tagName === "input" &&
        inputBlocklist.indexOf(element.getAttribute("type")?.toLowerCase() || "") === -1)
    );
  }

  const handler = (event: KeyboardEvent) => {
    if (!actionsRef.current.enabled()) return;
    if (isTextBox(event.target as Element) || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    const keybindFunction = keybindings[event.key] || codebindings[event.code];
    if (keybindFunction) {
      event.preventDefault();
      keybindFunction();
    }
  };

  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}
