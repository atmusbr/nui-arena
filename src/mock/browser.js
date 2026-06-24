import isBrowser from "@utils/isBrowser";

if (import.meta.env.DEV && isBrowser()) {
  const BACKGROUND_URL = "https://atmusbr.github.io/background.jpg";
  const FAVICON_URL = "https://atmusbr.github.io/favicon.png";

  if (typeof window.GetParentResourceName !== "function") {
    window.GetParentResourceName = () => "arena";
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : (input?.url ?? "");
    const match = /^https?:\/\/(?:arena|nui-fallback)\/(.+)$/.exec(url);
    if (!match) return realFetch(input, init);

    const method = match[1];
    let body = {};
    try {
      if (init?.body) body = JSON.parse(init.body);
    } catch {
      /* */
    }

    console.log(`[mock] NUI ${method}`, body);
    return new Response(JSON.stringify({}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;
    document.body.style.backgroundImage = `url("${BACKGROUND_URL}")`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  const send = (Action, extra = {}) =>
    window.postMessage({ Action, ...extra }, "*");

  window.nui = {
    show: () => send("Show"),
    hide: () => send("Hide"),
    tdm: (team = "Alpha", a = 12, b = 8, limit = 25, streak = 3, players = 8) =>
      send("Players", {
        Mode: "tdm",
        Team: team,
        AlphaScore: a,
        BravoScore: b,
        ScoreLimit: limit,
        Streek: streak,
        Players: players,
      }),
    gungame: (
      weapon = "AK-47",
      level = 5,
      total = 20,
      streak = 2,
      players = 6,
    ) =>
      send("Players", {
        Mode: "gungame",
        Weapon: weapon,
        Level: level,
        Total: total,
        Streek: streak,
        Players: players,
      }),
    ffa: (streak = 5, players = 10) =>
      send("Players", { Mode: "ffa", Streek: streak, Players: players }),
    endTdm: (winner = "Alpha") =>
      send("MatchEnd", { Mode: "tdm", Winner: winner }),
    endGungame: (winner = "Player1") =>
      send("MatchEnd", { Mode: "gungame", Winner: winner }),
  };

  const seed = () => {
    send("Show");
    send("Players", {
      Mode: "tdm",
      Team: "Alpha",
      AlphaScore: 12,
      BravoScore: 8,
      ScoreLimit: 25,
      Streek: 3,
      Players: 8,
    });
    console.log(
      [
        "%c[mock] arena — helpers:",
        "  nui.tdm()                    // TDM (Alpha vs Bravo)",
        "  nui.gungame()                // Gun Game",
        "  nui.ffa()                    // Free For All",
        "  nui.endTdm('Bravo')         // fim de partida TDM",
        "  nui.endGungame('Player1')   // fim de partida GunGame",
        "  nui.hide() / nui.show()",
      ].join("\n"),
      "font-weight:bold",
    );
  };
  setTimeout(seed, 50);
}
