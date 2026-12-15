import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";

import Hls from "hls.js";
import api from "../../../services/api";
import { redirectToLoginForExpiredSession } from "../../../utils/authSession";
import VideoPlayer, { shouldRefreshAiSubtitleTrack } from "./VideoPlayer";

jest.mock("../../../utils/authSession", () => ({
  redirectToLoginForExpiredSession: jest.fn(),
}));

jest.mock("hls.js", () => ({
  __esModule: true,
  default: class MockHls {
    static instances = [];

    static Events = {
      AUDIO_TRACKS_UPDATED: "audio-tracks-updated",
      AUDIO_TRACK_SWITCHED: "audio-track-switched",
      MANIFEST_PARSED: "manifest-parsed",
      ERROR: "error",
    };

    static isSupported() {
      return true;
    }

    constructor(config = {}) {
      this.audioTrack = -1;
      this.levels = [];
      this.listeners = new Map();
      this.config = config;
      MockHls.instances.push(this);
    }

    loadSource(source) {
      this.source = source;
    }

    attachMedia() {}

    destroy() {}

    on(event, listener) {
      this.listeners.set(event, listener);
    }

    emit(event, data) {
      this.listeners.get(event)?.(event, data);
    }
  },
}));

jest.mock("../../../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(() => Promise.reject({ response: { status: 403 } })),
    post: jest.fn(),
    put: jest.fn(() => Promise.resolve({ data: {} })),
  },
}));

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}

    disconnect() {}
  };
});

beforeEach(() => {
  jest.clearAllMocks();
  Hls.instances.length = 0;
  localStorage.clear();
  api.get.mockImplementation((url) => {
    if (
      url === "/users/player-preferences"
      || url === "/ai-subtitles/config"
      || url.startsWith("/ai-subtitles/videos/")
    ) {
      return new Promise(() => {});
    }
    return Promise.reject({ response: { status: 403 } });
  });
  api.put.mockImplementation((_url, preferences) => Promise.resolve({
    data: { preferences },
  }));
});

const openSettings = () => {
  fireEvent.click(screen.getByRole("button", { name: "Ouvrir les réglages du lecteur" }));
  return screen.getByRole("menu", { name: "Réglages du lecteur" });
};

const renderPlayer = () => render(
  <VideoPlayer
    video={{
      VideoID: 14,
      CheminAcces: "uploads/video/14/hls/master.m3u8",
      subtitles: [],
      aiFeaturesAccepted: true,
    }}
    backgroundBlur={{ current: null }}
  />
);

const prepareInteractionLayer = (container) => {
  const layer = screen.getByTestId("player-interaction-layer");
  layer.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    right: 1000,
    bottom: 500,
    width: 1000,
    height: 500,
    x: 0,
    y: 0,
    toJSON: () => {},
  });

  return {
    layer,
    videoElement: container.querySelector("video"),
  };
};

it("active et désactive la boucle native et la réinitialise à chaque vidéo", () => {
  const player = (id) => (
    <VideoPlayer
      video={{ VideoID: id, CheminAcces: `uploads/video/${id}/hls/master.m3u8`, subtitles: [] }}
      backgroundBlur={{ current: null }}
    />
  );
  const { container, rerender } = render(player(12));
  const button = screen.getByRole("button", { name: "Lecture en boucle" });
  const checkLoop = (enabled) => {
    expect(container.querySelector("video").loop).toBe(enabled);
    expect(button).toHaveAttribute("aria-pressed", String(enabled));
  };

  checkLoop(false);
  fireEvent.click(button);
  checkLoop(true);
  fireEvent.click(button);
  checkLoop(false);
  fireEvent.click(button);
  rerender(player(13));
  checkLoop(false);
});

it("remplace les contrôles natifs par la barre de progression personnalisée", () => {
  const { container } = render(
    <VideoPlayer
      video={{
        VideoID: 12,
        CheminAcces: "uploads/video/12/hls/master.m3u8",
        subtitles: [],
      }}
      backgroundBlur={{ current: null }}
    />
  );

  expect(container.querySelector("video")).not.toHaveAttribute("controls");
  expect(screen.getByRole("slider", { name: "Position de lecture" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Lire" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Basculer en plein écran" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Ouvrir les réglages du lecteur" })).toBeInTheDocument();
  expect(container.querySelector(".resolution-selector")).not.toBeInTheDocument();
  expect(container.querySelector(".ambient-light-selector")).not.toBeInTheDocument();
});

it("recharge un manifeste sans IA et désactive les sous-titres lors d'un refus en lecture", async () => {
  const { container } = render(
    <VideoPlayer
      video={{
        VideoID: 91,
        CheminAcces: "api/media/videos/91/master.m3u8",
        aiFeaturesAccepted: true,
        subtitles: [
          { label: "Français classique", url: "/classic.vtt", origin: "IMPORTED" },
          { label: "Japanese IA", url: "/ai.vtt", origin: "AI" },
        ],
      }}
      backgroundBlur={{ current: null }}
    />
  );
  expect(Hls.instances[0].source).toContain("access=0");
  expect(container.querySelectorAll("track")).toHaveLength(2);

  await act(async () => {
    window.dispatchEvent(new CustomEvent("sami:ai-preference-changed", {
      detail: { status: "REFUSED", accepted: false },
    }));
  });

  await waitFor(() => {
    expect(Hls.instances).toHaveLength(2);
    expect(Hls.instances[1].source).toContain("access=1");
    expect(container.querySelectorAll("track")).toHaveLength(1);
  });
});

it("demande une reconnexion lorsque la session expire pendant le chargement HLS", () => {
  renderPlayer();

  act(() => {
    Hls.instances[0].emit(Hls.Events.ERROR, {
      fatal: true,
      response: { code: 401 },
    });
  });

  expect(redirectToLoginForExpiredSession).toHaveBeenCalledTimes(1);
});

it("authentifie toutes les requêtes HLS avec une autorisation limitée à la vidéo", () => {
  render(
    <VideoPlayer
      video={{
        VideoID: 7,
        CheminAcces: "api/media/videos/7/master.m3u8",
        mediaAccessToken: "media-token-video-7",
        subtitles: [],
        aiFeaturesAccepted: true,
      }}
      backgroundBlur={{ current: null }}
    />
  );
  const xhr = {
    withCredentials: false,
    setRequestHeader: jest.fn(),
  };

  Hls.instances[0].config.xhrSetup(xhr);

  expect(xhr.withCredentials).toBe(true);
  expect(xhr.setRequestHeader).toHaveBeenCalledWith(
    "X-SAMI-Media-Token",
    "media-token-video-7"
  );
});

it("regroupe les sous-titres dans les réglages avec les drapeaux et l'option de désactivation", () => {
  render(
    <VideoPlayer
      video={{
        VideoID: 13,
        CheminAcces: "uploads/video/13/hls/master.m3u8",
        subtitles: [
          { label: "Français", url: "/fr.vtt" },
          { label: "English", url: "/en.vtt" },
        ],
      }}
      backgroundBlur={{ current: null }}
    />
  );

  openSettings();
  expect(screen.getByRole("menuitem", { name: /Audio Par défaut/ })).toBeInTheDocument();
  expect(screen.getByRole("menuitem", { name: /Ambiance Classique/ })).toBeInTheDocument();
  expect(screen.getByRole("menuitem", { name: /Qualité Indisponible/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("menuitem", { name: /Sous-titres Désactivés/ }));
  expect(screen.getByRole("menuitemradio", { name: "Désactivés" })).toHaveAttribute(
    "aria-checked",
    "true"
  );

  fireEvent.click(screen.getByRole("menuitemradio", { name: "Français" }));
  expect(screen.getByRole("menuitemradio", { name: "Français" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
  expect(screen.getByTitle("Langue : français")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("menuitemradio", { name: "English" }));
  expect(screen.getByRole("menuitemradio", { name: "English" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
  expect(screen.getByTitle("Langue : anglais")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("menuitemradio", { name: "Désactivés" }));
  expect(screen.getByRole("menuitemradio", { name: "Désactivés" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
});

it("affiche les sous-titres personnalisés au-dessus de la barre de progression", () => {
  const { container } = render(
    <VideoPlayer
      video={{
        VideoID: 18,
        CheminAcces: "uploads/video/18/hls/master.m3u8",
        subtitles: [{ label: "Français", language: "fr", url: "/fr.vtt" }],
      }}
      backgroundBlur={{ current: null }}
    />
  );
  const videoElement = container.querySelector("video");
  const trackElement = container.querySelector("track");
  expect(trackElement).toHaveAttribute("srclang", "fr");
  const textTrack = new EventTarget();
  textTrack.mode = "disabled";
  textTrack.activeCues = [{ startTime: 1, endTime: 3, text: "Bonjour\nà tous" }];
  Object.defineProperty(trackElement, "track", { configurable: true, value: textTrack });
  Object.defineProperty(videoElement, "textTracks", { configurable: true, value: [textTrack] });

  fireEvent.load(trackElement);
  act(() => textTrack.dispatchEvent(new Event("cuechange")));

  expect(textTrack.mode).toBe("disabled");
  expect(screen.queryByTestId("player-subtitles")).not.toBeInTheDocument();

  openSettings();
  fireEvent.click(screen.getByRole("menuitem", { name: /Sous-titres Désactivés/ }));
  fireEvent.click(screen.getByRole("menuitemradio", { name: "Français" }));

  let subtitles = screen.getByTestId("player-subtitles");
  expect(subtitles).toHaveClass("bottom-16", "transition-[bottom]", "duration-300");
  expect(subtitles).toHaveTextContent("Bonjour à tous");
  expect(textTrack.mode).toBe("hidden");

  fireEvent.pointerDown(document.body);
  fireEvent.play(videoElement);
  fireEvent.click(screen.getByTestId("player-interaction-layer"));
  subtitles = screen.getByTestId("player-subtitles");
  expect(subtitles).toHaveClass("bottom-4");

  fireEvent.click(screen.getByTestId("player-interaction-layer"));
  expect(screen.getByTestId("player-subtitles")).toHaveClass("bottom-16");

  fireEvent(videoElement, new Event("enterpictureinpicture"));
  expect(textTrack.mode).toBe("showing");
  expect(screen.queryByTestId("player-subtitles")).not.toBeInTheDocument();

  fireEvent(videoElement, new Event("leavepictureinpicture"));
  expect(textTrack.mode).toBe("hidden");
  expect(screen.getByTestId("player-subtitles")).toBeInTheDocument();
});

it("affiche et change les pistes audio uniquement pour une vidéo multi-audio expérimentale", () => {
  render(
    <VideoPlayer
      video={{
        VideoID: 15,
        CheminAcces: "uploads/video/15/hls/master.m3u8",
        subtitles: [],
        audioTracks: [
          { label: "Japonais", language: "ja", isDefault: true },
          { label: "Français", language: "fr", isDefault: false },
        ],
      }}
      backgroundBlur={{ current: null }}
      multiAudioEnabled
    />
  );

  const hls = Hls.instances.at(-1);
  act(() => {
    hls.emit(Hls.Events.AUDIO_TRACKS_UPDATED, {
      audioTracks: [
        { name: "Japonais", lang: "ja", default: true },
        { name: "Français", lang: "fr", default: false },
      ],
    });
  });

  openSettings();
  fireEvent.click(screen.getByRole("menuitem", { name: /Audio Japonais/ }));
  expect(screen.getByRole("menuitemradio", { name: "Japonais" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
  expect(screen.getByTitle("Langue : japonais")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("menuitemradio", { name: "Français" }));
  expect(hls.audioTrack).toBe(1);
  expect(screen.getByRole("menuitemradio", { name: "Français" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
});

it("affiche Original et le doublage IA lorsque seule la piste IA existe dans les métadonnées", () => {
  render(
    <VideoPlayer
      video={{
        VideoID: 7,
        CheminAcces: "api/media/videos/7/master.m3u8",
        subtitles: [],
        audioTracks: [{
          label: "Français — doublage IA",
          language: "fr",
          isDefault: false,
          origin: "AI_DUB",
          synthetic: true,
        }],
      }}
      backgroundBlur={{ current: null }}
      multiAudioEnabled
    />
  );

  const hls = Hls.instances.at(-1);
  act(() => {
    hls.emit(Hls.Events.AUDIO_TRACKS_UPDATED, {
      audioTracks: [
        { name: "Original", default: true },
        { name: "Français — doublage IA", lang: "fr", default: false },
      ],
    });
  });

  openSettings();
  const audioMenu = screen.getByRole("menuitem", { name: /Audio.*Original/ });
  expect(audioMenu).toBeEnabled();
  fireEvent.click(audioMenu);
  expect(screen.getByRole("menuitemradio", { name: /Original/ })).toBeInTheDocument();
  expect(screen.getByRole("menuitemradio", { name: "Français — doublage IA" })).toBeInTheDocument();
});

it("conserve l'entrée audio désactivée pour les anciennes vidéos", () => {
  render(
    <VideoPlayer
      video={{
        VideoID: 16,
        CheminAcces: "uploads/video/16/hls/master.m3u8",
        subtitles: [],
        audioTracks: [],
      }}
      backgroundBlur={{ current: null }}
      multiAudioEnabled
    />
  );

  openSettings();
  expect(screen.getByRole("menuitem", { name: "Audio Par défaut" })).toBeDisabled();
});

it("conserve l'entrée audio désactivée lorsque la fonctionnalité expérimentale est inactive", () => {
  render(
    <VideoPlayer
      video={{
        VideoID: 17,
        CheminAcces: "uploads/video/17/hls/master.m3u8",
        subtitles: [],
        audioTracks: [
          { label: "Japonais", language: "ja", isDefault: true },
          { label: "Français", language: "fr", isDefault: false },
        ],
      }}
      backgroundBlur={{ current: null }}
    />
  );

  const hls = Hls.instances.at(-1);
  act(() => {
    hls.emit(Hls.Events.AUDIO_TRACKS_UPDATED, {
      audioTracks: [
        { name: "Japonais", lang: "ja", default: true },
        { name: "Français", lang: "fr", default: false },
      ],
    });
  });

  openSettings();
  expect(screen.getByRole("menuitem", { name: "Audio Par défaut" })).toBeDisabled();
});

it("permet de demander un sous-titre IA lorsqu'aucune piste n'existe", async () => {
  api.get.mockImplementation((url) => {
    if (url === "/users/player-preferences") return new Promise(() => {});
    if (url === "/ai-subtitles/config") {
      return Promise.resolve({
        data: {
          active: true,
          environmentEnabled: true,
          languages: [
            { code: "fr", label: "Français" },
            { code: "en", label: "Anglais" },
          ],
        },
      });
    }
    if (url === "/ai-subtitles/videos/14") {
      return Promise.resolve({ data: { jobs: [] } });
    }
    return Promise.reject({ response: { status: 403 } });
  });
  api.post.mockResolvedValue({
    data: {
      job: { id: "ai-job-14-fr", targetLanguage: "fr", status: "QUEUED" },
    },
  });
  renderPlayer();

  await waitFor(() => expect(api.get).toHaveBeenCalledWith("/ai-subtitles/config"));
  openSettings();
  fireEvent.click(await screen.findByRole("menuitem", {
    name: /Sous-titres Génération disponible/,
  }));
  fireEvent.click(screen.getByRole("button", { name: "Générer ce sous-titre" }));

  await waitFor(() => expect(api.post).toHaveBeenCalledWith(
    "/ai-subtitles/videos/14/requests",
    { language: "fr" }
  ));
  expect(await screen.findByText("La génération a été ajoutée à la file."))
    .toBeInTheDocument();
});

it("recharge une piste existante lorsqu'une recréation IA vient de se terminer", () => {
  expect(shouldRefreshAiSubtitleTrack({
    job: { id: "ai-job-14-fr", targetLanguage: "fr", status: "COMPLETED" },
    previousJobs: [{ id: "ai-job-14-fr", targetLanguage: "fr", status: "LEASED" }],
    subtitles: [{ language: "fr", url: "/fr_ai.vtt" }],
    refreshedJobIds: new Set(),
  })).toBe(true);

  expect(shouldRefreshAiSubtitleTrack({
    job: { id: "ai-job-14-fr", targetLanguage: "fr", status: "COMPLETED" },
    previousJobs: [{ id: "ai-job-14-fr", targetLanguage: "fr", status: "COMPLETED" }],
    subtitles: [{ language: "fr", url: "/fr_ai.vtt" }],
    refreshedJobIds: new Set(),
  })).toBe(false);
});

it("change la qualité depuis un sous-menu et conserve le mode automatique", () => {
  renderPlayer();
  const hls = Hls.instances.at(-1);
  hls.levels = [{ height: 360 }, { height: 1080 }];

  act(() => {
    hls.emit(Hls.Events.MANIFEST_PARSED, {});
  });

  openSettings();
  fireEvent.click(screen.getByRole("menuitem", { name: "Qualité Automatique" }));
  expect(screen.getByRole("menuitemradio", { name: "Automatique" })).toHaveAttribute(
    "aria-checked",
    "true"
  );

  fireEvent.click(screen.getByRole("menuitemradio", { name: "1080p" }));
  expect(hls.currentLevel).toBe(1);
  expect(screen.getByRole("menuitemradio", { name: "1080p" })).toHaveAttribute(
    "aria-checked",
    "true"
  );
});

it("configure l'ambiance dans son sous-menu et ferme les réglages à l'extérieur", async () => {
  renderPlayer();

  openSettings();
  fireEvent.click(screen.getByRole("menuitem", { name: /Ambiance Classique/ }));
  const ambienceToggle = screen.getByRole("switch", { name: "Lumière d'ambiance" });
  expect(ambienceToggle).toHaveAttribute("aria-checked", "true");

  fireEvent.click(screen.getByRole("switch", { name: "Mode d'ambiance avancé" }));
  expect(screen.getByRole("slider", { name: "Découpage de la lumière d'ambiance" }))
    .toHaveValue("3");
  fireEvent.change(screen.getByRole("slider", { name: "Fréquence de la lumière d'ambiance" }), {
    target: { value: "3" },
  });
  expect(screen.getByText("24 fois/s")).toBeInTheDocument();

  fireEvent.click(ambienceToggle);
  expect(ambienceToggle).toHaveAttribute("aria-checked", "false");
  await waitFor(() => expect(api.put).toHaveBeenLastCalledWith(
    "/users/player-preferences",
    expect.objectContaining({
      ambientLightEnabled: false,
      ambientLightMode: "advanced",
      ambientLightRefreshRate: 24,
      ambientLightGridSize: 3,
    })
  ));

  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole("menu", { name: "Réglages du lecteur" })).not.toBeInTheDocument();
});

it("migre une seule fois l'ancien toggle local vers le compte", async () => {
  localStorage.setItem("sami-ambient-light-enabled", "false");
  api.get.mockImplementation((url) => {
    if (url === "/users/player-preferences") {
      return Promise.resolve({
        data: {
          initialized: false,
          preferences: {
            ambientLightEnabled: true,
            ambientLightMode: "classic",
            ambientLightRefreshRate: 6,
            ambientLightGridSize: 3,
          },
        },
      });
    }
    return Promise.reject({ response: { status: 403 } });
  });

  renderPlayer();

  await waitFor(() => expect(api.put).toHaveBeenCalledWith(
    "/users/player-preferences",
    {
      cinemaEnabled: false,
      ambientLightEnabled: false,
      ambientLightMode: "classic",
      ambientLightRefreshRate: 6,
      ambientLightGridSize: 3,
    }
  ));
  expect(localStorage.getItem("sami-ambient-light-enabled")).toBeNull();

  openSettings();
  expect(screen.getByRole("menuitem", { name: "Ambiance Désactivée" })).toBeInTheDocument();
});

it("étend les secteurs du pourtour sur tout le dôme en mode avancé", async () => {
  const ambientContext = {
    clearRect: jest.fn(),
    fillRect: jest.fn(),
    fillStyle: "",
  };
  const ambientCanvas = {
    tagName: "CANVAS",
    width: 1,
    height: 1,
    style: {},
    getContext: jest.fn(() => ambientContext),
  };
  const sampleContext = {
    drawImage: jest.fn(),
    getImageData: jest.fn((_x, _y, width, height) => {
      const data = new Uint8ClampedArray(width * height * 4);
      for (let offset = 0; offset < data.length; offset += 4) {
        data[offset] = 120;
        data[offset + 1] = 40;
        data[offset + 2] = 20;
        data[offset + 3] = 255;
      }
      return { data, width, height };
    }),
  };
  const getContext = jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue(sampleContext);
  const { container } = render(
    <VideoPlayer
      video={{
        VideoID: 19,
        CheminAcces: "uploads/video/19/hls/master.m3u8",
        subtitles: [],
      }}
      backgroundBlur={{ current: ambientCanvas }}
    />
  );
  const videoElement = container.querySelector("video");
  Object.defineProperties(videoElement, {
    videoWidth: { configurable: true, value: 1920 },
    videoHeight: { configurable: true, value: 1080 },
    paused: { configurable: true, value: false },
    ended: { configurable: true, value: false },
  });
  videoElement.requestVideoFrameCallback = jest.fn(() => 41);
  videoElement.cancelVideoFrameCallback = jest.fn();

  openSettings();
  fireEvent.click(screen.getByRole("menuitem", { name: /Ambiance Classique/ }));
  fireEvent.click(screen.getByRole("switch", { name: "Mode d'ambiance avancé" }));
  ambientContext.fillRect.mockClear();
  fireEvent.play(videoElement);

  await waitFor(() => expect(ambientCanvas.width).toBe(3));
  expect(ambientCanvas.height).toBe(3);
  expect(ambientContext.fillRect).toHaveBeenCalledTimes(9);
  expect(ambientContext.fillRect).toHaveBeenCalledWith(1, 1, 1, 1);
  expect(videoElement.requestVideoFrameCallback).toHaveBeenCalledTimes(1);

  // Le PiP suspend l'analyse sans modifier la préférence du compte.
  await act(async () => {});
  api.put.mockClear();
  fireEvent(videoElement, new Event("enterpictureinpicture"));
  expect(videoElement.cancelVideoFrameCallback).toHaveBeenCalledWith(41);
  expect(ambientCanvas.width).toBe(1);
  expect(ambientCanvas.style.backgroundColor).toBe("rgb(3, 3, 3)");
  fireEvent(videoElement, new Event("leavepictureinpicture"));
  expect(videoElement.requestVideoFrameCallback).toHaveBeenCalledTimes(2);
  expect(ambientCanvas.width).toBe(3);
  expect(api.put).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("switch", { name: "Lumière d'ambiance" }));
  fireEvent(videoElement, new Event("enterpictureinpicture"));
  fireEvent(videoElement, new Event("leavepictureinpicture"));
  expect(videoElement.requestVideoFrameCallback).toHaveBeenCalledTimes(2);

  fireEvent.pause(videoElement);
  getContext.mockRestore();
});

it.each(["classic", "tactile", "remote"])("charge la préférence cinéma du compte avec les contrôles %s", async (interactionMode) => {
  api.get.mockImplementation((url) => url === "/users/player-preferences"
    ? Promise.resolve({ data: { initialized: true, preferences: { cinemaEnabled: true } } })
    : new Promise(() => {}));
  const onCinemaModeChange = jest.fn();
  render(<VideoPlayer video={{ VideoID: 14 }} interactionMode={interactionMode} onCinemaModeChange={onCinemaModeChange} />);
  await act(async () => {});
  expect(onCinemaModeChange).toHaveBeenLastCalledWith(interactionMode === "classic");
  openSettings();
  fireEvent.click(screen.getByRole("menuitem", { name: /Ambiance Classique/ }));
  if (interactionMode === "classic") {
    const toggle = screen.getByRole("switch", { name: "Affichage cinéma" });
    expect(toggle).toHaveAttribute("aria-checked", "true");
    fireEvent.click(toggle);
    expect(onCinemaModeChange).toHaveBeenLastCalledWith(false);
    await waitFor(() => expect(api.put).toHaveBeenCalledWith("/users/player-preferences", expect.objectContaining({ cinemaEnabled: false, ambientLightEnabled: true })));
  } else {
    expect(screen.queryByRole("switch", { name: "Affichage cinéma" })).not.toBeInTheDocument();
  }
});

it("désactive le bouton PiP si le navigateur ne le prend pas en charge", () => {
  renderPlayer();
  const button = screen.getByRole("button", { name: "Activer le Picture-in-Picture" });
  expect(button).toBeDisabled();
  expect(button.closest("[data-player-actions]")).toBeInTheDocument();
  expect(button.closest("[data-player-pip]").nextElementSibling).toHaveAttribute("aria-label", "Basculer en plein écran");
  openSettings();
  expect(screen.queryByRole("menuitem", { name: /Picture-in-Picture/ })).not.toBeInTheDocument();
});

it("entre et sort du PiP depuis la barre de commandes et affiche les erreurs sans changer l'ambiance", async () => {
  window.documentPictureInPicture = { requestWindow: jest.fn() };
  const { container } = renderPlayer();
  const element = container.querySelector("video");
  Object.defineProperty(document, "pictureInPictureEnabled", { configurable: true, value: true });
  element.requestPictureInPicture = jest.fn(async () => {
    document.pictureInPictureElement = element;
    fireEvent(element, new Event("enterpictureinpicture"));
  });
  document.exitPictureInPicture = jest.fn(async () => {
    document.pictureInPictureElement = null;
    fireEvent(element, new Event("leavepictureinpicture"));
  });
  try {
    fireEvent.loadedMetadata(element);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Activer le Picture-in-Picture" })));
    expect(element.requestPictureInPicture).toHaveBeenCalledTimes(1);
    expect(window.documentPictureInPicture.requestWindow).not.toHaveBeenCalled();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Quitter le Picture-in-Picture" })));
    expect(document.exitPictureInPicture).toHaveBeenCalledTimes(1);
    element.requestPictureInPicture.mockRejectedValue(new Error("NotAllowedError"));
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Activer le Picture-in-Picture" })));
    expect(screen.getByRole("alert")).toHaveTextContent("Impossible de changer le mode Picture-in-Picture");
    expect(api.put).not.toHaveBeenCalled();
  } finally {
    delete document.pictureInPictureEnabled;
    delete document.pictureInPictureElement;
    delete document.exitPictureInPicture;
    delete window.documentPictureInPicture;
  }
});

it("synchronise le PiP Safari avec son changement de présentation natif", async () => {
  const { container } = renderPlayer();
  const element = container.querySelector("video");
  element.webkitSupportsPresentationMode = jest.fn(() => true);
  element.webkitSetPresentationMode = jest.fn((mode) => {
    element.webkitPresentationMode = mode;
    fireEvent(element, new Event("webkitpresentationmodechanged"));
  });
  fireEvent.loadedMetadata(element);
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Activer le Picture-in-Picture" })));
  expect(element.webkitSetPresentationMode).toHaveBeenCalledWith("picture-in-picture");
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Quitter le Picture-in-Picture" })));
  expect(element.webkitSetPresentationMode).toHaveBeenCalledWith("inline");
});

describe("raccourcis clavier du lecteur", () => {
  it("recule et avance de 15 secondes avec les flèches horizontales", () => {
    const { container } = renderPlayer();
    const videoElement = container.querySelector("video");

    Object.defineProperty(videoElement, "duration", {
      configurable: true,
      value: 200,
    });
    videoElement.currentTime = 100;

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(videoElement.currentTime).toBe(85);

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(videoElement.currentTime).toBe(100);
  });

  it("augmente et réduit le volume avec les flèches verticales", () => {
    const { container } = renderPlayer();
    const videoElement = container.querySelector("video");
    act(() => {
      videoElement.volume = 0.5;
    });

    fireEvent.keyDown(window, { key: "ArrowUp" });
    expect(videoElement.volume).toBeCloseTo(0.55);

    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(videoElement.volume).toBeCloseTo(0.5);
  });

  it("bascule lecture et pause avec la barre espace sans répéter l'action", () => {
    const { container } = renderPlayer();
    const videoElement = container.querySelector("video");
    let paused = true;

    Object.defineProperty(videoElement, "paused", {
      configurable: true,
      get: () => paused,
    });
    videoElement.play = jest.fn(() => {
      paused = false;
      return Promise.resolve();
    });
    videoElement.pause = jest.fn(() => {
      paused = true;
    });

    fireEvent.keyDown(window, { key: " ", code: "Space" });
    expect(videoElement.play).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: " ", code: "Space", repeat: true });
    expect(videoElement.pause).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: " ", code: "Space" });
    expect(videoElement.pause).toHaveBeenCalledTimes(1);
  });

  it("laisse les champs et boutons gérer leurs propres touches", () => {
    const { container } = renderPlayer();
    const videoElement = container.querySelector("video");
    const input = document.createElement("input");
    const play = jest.fn(() => Promise.resolve());

    Object.defineProperty(videoElement, "paused", {
      configurable: true,
      get: () => true,
    });
    videoElement.play = play;
    container.appendChild(input);

    fireEvent.keyDown(input, { key: " ", code: "Space" });
    fireEvent.keyDown(screen.getByRole("button", { name: "Lire" }), {
      key: " ",
      code: "Space",
    });

    expect(play).not.toHaveBeenCalled();
  });
});

it("affiche au clic la liste complète des commandes du lecteur", () => {
  renderPlayer();

  const helpButton = screen.getByRole("button", {
    name: "Afficher les commandes du lecteur",
  });
  expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

  fireEvent.click(helpButton);

  expect(screen.getByRole("tooltip")).toBeInTheDocument();
  expect(screen.getByText("Clavier")).toBeInTheDocument();
  expect(screen.getByText("Clics sur la vidéo")).toBeInTheDocument();
  expect(screen.getAllByText("Reculer de 15 secondes")).toHaveLength(2);
  expect(screen.getAllByText("Avancer de 15 secondes")).toHaveLength(2);
  expect(screen.getByText("Augmenter le volume")).toBeInTheDocument();
  expect(screen.getByText("Réduire le volume")).toBeInTheDocument();
  expect(screen.getAllByText("Lecture / pause")).toHaveLength(2);
  expect(screen.getByText("Afficher / masquer les contrôles")).toBeInTheDocument();
  expect(screen.getByText("Basculer en plein écran")).toBeInTheDocument();
  expect(screen.getByText("2× gauche")).toBeInTheDocument();
  expect(screen.getByText("2× centre")).toBeInTheDocument();
  expect(screen.getByText("2× droite")).toBeInTheDocument();

  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
});

describe("zones de clic du lecteur", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it("affiche puis masque les contrôles lors de clics simples successifs", () => {
    const { container } = renderPlayer();
    const { layer, videoElement } = prepareInteractionLayer(container);

    fireEvent.play(videoElement);
    expect(screen.getByTestId("player-controls")).toHaveClass("opacity-0");

    fireEvent.click(layer, { clientX: 100, clientY: 250, detail: 1 });
    expect(screen.getByTestId("player-controls")).toHaveClass("opacity-100");

    fireEvent.click(layer, { clientX: 100, clientY: 250, detail: 1 });
    expect(screen.getByTestId("player-controls")).toHaveClass("opacity-0");
    expect(screen.getByTestId("player-controls")).not.toHaveClass("group-hover:opacity-100");
  });

  it("respecte le masquage explicite lorsque la vidéo est en pause", () => {
    const { container } = renderPlayer();
    const { layer } = prepareInteractionLayer(container);

    expect(screen.getByTestId("player-controls")).toHaveClass("opacity-100");

    fireEvent.click(layer, { clientX: 100, clientY: 250, detail: 1 });
    fireEvent.click(layer, { clientX: 100, clientY: 250, detail: 1 });

    expect(screen.getByTestId("player-controls")).toHaveClass("opacity-0");
  });

  it("bascule lecture/pause après un clic simple limité à la cible centrale", () => {
    const { container } = renderPlayer();
    const { layer, videoElement } = prepareInteractionLayer(container);
    const play = jest.fn(() => Promise.resolve());

    Object.defineProperty(videoElement, "paused", {
      configurable: true,
      get: () => true,
    });
    videoElement.play = play;

    fireEvent.click(layer, { clientX: 500, clientY: 250, detail: 1 });
    expect(play).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(300);
    });
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("recule ou avance de 15 secondes au double-clic dans les zones latérales", () => {
    const { container } = renderPlayer();
    const { layer, videoElement } = prepareInteractionLayer(container);

    Object.defineProperty(videoElement, "duration", {
      configurable: true,
      value: 200,
    });
    videoElement.currentTime = 100;

    fireEvent.doubleClick(layer, { clientX: 100, clientY: 250, detail: 2 });
    expect(videoElement.currentTime).toBe(85);

    fireEvent.doubleClick(layer, { clientX: 900, clientY: 250, detail: 2 });
    expect(videoElement.currentTime).toBe(100);
  });

  it("active le plein écran au double-clic dans la moitié centrale sans lancer la lecture", () => {
    const { container } = renderPlayer();
    const { layer, videoElement } = prepareInteractionLayer(container);
    const play = jest.fn(() => Promise.resolve());
    const requestFullscreen = jest.fn(() => Promise.resolve());

    Object.defineProperty(videoElement, "paused", {
      configurable: true,
      get: () => true,
    });
    videoElement.play = play;
    layer.parentElement.requestFullscreen = requestFullscreen;

    fireEvent.click(layer, { clientX: 500, clientY: 250, detail: 1 });
    fireEvent.click(layer, { clientX: 500, clientY: 250, detail: 2 });
    fireEvent.doubleClick(layer, { clientX: 500, clientY: 250, detail: 2 });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(requestFullscreen).toHaveBeenCalledTimes(1);
    expect(play).not.toHaveBeenCalled();
  });
});

it("saute les génériques validés et conserve le bouton suivant après le dernier", () => {
  const onNextEpisode = jest.fn();
  const { container } = render(<VideoPlayer
    video={{ VideoID: 14, CheminAcces: "uploads/video/14/hls/master.m3u8", subtitles: [] }}
    backgroundBlur={{ current: null }}
    creditSegments={[{ Start: 10, End: 20, Status: "APPROVED" }, { Start: 80, End: 90, Status: "APPROVED" }, { Start: 95, End: 99, Status: "PENDING" }]}
    nextEpisode={{ VideoID: 15 }} onNextEpisode={onNextEpisode}
  />);
  const media = container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 100 });
  fireEvent.durationChange(media);
  media.currentTime = 10; fireEvent.timeUpdate(media);
  expect(screen.queryByText("Épisode suivant")).not.toBeInTheDocument();
  fireEvent.click(screen.getByText("Passer le générique"));
  expect(media.currentTime).toBe(20);
  expect(screen.queryByText("Passer le générique")).not.toBeInTheDocument();
  media.currentTime = 80; fireEvent.timeUpdate(media);
  expect(screen.getByText("Passer le générique")).toBeInTheDocument();
  expect(screen.getByText("Épisode suivant")).toBeInTheDocument();
  media.currentTime = 95; fireEvent.timeUpdate(media);
  expect(screen.queryByText("Passer le générique")).not.toBeInTheDocument();
  fireEvent.click(screen.getByText("Épisode suivant"));
  expect(onNextEpisode).toHaveBeenCalledTimes(1);
  media.currentTime = 79; fireEvent.timeUpdate(media);
  expect(screen.queryByText("Épisode suivant")).not.toBeInTheDocument();
});

it("attend les métadonnées du nouvel épisode avant de repartir de zéro", () => {
  const mediaVideo = id => ({ VideoID: id, CheminAcces: `uploads/video/${id}/master.m3u8`, subtitles: [] });
  const { container, rerender } = render(<VideoPlayer video={mediaVideo(14)} backgroundBlur={{ current: null }} />);
  const media = container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 100 });
  media.play = jest.fn().mockResolvedValue(undefined);
  fireEvent.loadedMetadata(media);
  media.currentTime = 90;
  rerender(<VideoPlayer video={mediaVideo(15)} backgroundBlur={{ current: null }} initialPlaybackTime={0} autoPlayOnLoad />);
  expect(media.play).not.toHaveBeenCalled();
  fireEvent.loadedMetadata(media);
  expect(media.currentTime).toBe(0);
  expect(media.play).toHaveBeenCalledTimes(1);
  media.currentTime = 15;
  fireEvent.loadedMetadata(media);
  expect(media.currentTime).toBe(15);
  expect(media.play).toHaveBeenCalledTimes(1);
});

it("propose l’épisode suivant à 90 % sans générique, uniquement avec un épisode accessible", () => {
  const video = { VideoID: 14, CheminAcces: "uploads/video/14/master.m3u8", subtitles: [] };
  const backgroundBlur = { current: null };
  const onNextEpisode = jest.fn();
  const { container, rerender } = render(<VideoPlayer video={video} backgroundBlur={backgroundBlur} nextEpisode={{ VideoID: 15 }} onNextEpisode={onNextEpisode} />);
  const media = container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 1500 });
  fireEvent.durationChange(media);
  media.currentTime = 1349; fireEvent.timeUpdate(media);
  expect(screen.queryByText("Épisode suivant")).not.toBeInTheDocument();
  media.currentTime = 1350; fireEvent.timeUpdate(media);
  fireEvent.click(screen.getByText("Épisode suivant"));
  expect(onNextEpisode).toHaveBeenCalledTimes(1);
  expect(screen.queryByText("Passer le générique")).not.toBeInTheDocument();
  rerender(<VideoPlayer video={video} backgroundBlur={backgroundBlur} nextEpisode={null} />);
  expect(screen.queryByText("Épisode suivant")).not.toBeInTheDocument();
});

it.each(["classic", "tactile", "remote"])("propose le contenu suivant de la saga au générique de fin en mode %s", (interactionMode) => {
  const onNextSagaContent = jest.fn();
  const { container } = render(<VideoPlayer interactionMode={interactionMode}
    video={{ VideoID: 1, CheminAcces: "film.mp4", subtitles: [] }} backgroundBlur={{ current: null }}
    creditSegments={[{ Start: 80, End: 90, Status: "APPROVED" }]}
    nextSagaContent={{ VideoID: 2, Titre: "X2" }} onNextSagaContent={onNextSagaContent} />);
  const media = container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 100 });
  fireEvent.durationChange(media);
  media.currentTime = 79; fireEvent.timeUpdate(media);
  expect(screen.queryByRole("button", { name: "Contenu suivant" })).not.toBeInTheDocument();
  media.currentTime = 80; fireEvent.timeUpdate(media);
  const next = screen.getByRole("button", { name: "Contenu suivant" });
  expect(next).toHaveAttribute("title", "X2");
  fireEvent.click(next);
  expect(onNextSagaContent).toHaveBeenCalledTimes(1);
  media.currentTime = 100; fireEvent.timeUpdate(media);
  expect(screen.getByRole("button", { name: "Contenu suivant" })).toBeInTheDocument();
});

it("utilise 90 % sans générique après 50 %, masque le bouton sans suite et conserve la priorité des épisodes", () => {
  const video = { VideoID: 1, CheminAcces: "film.mp4", subtitles: [] };
  const backgroundBlur = { current: null };
  const onNextEpisode = jest.fn();
  const onNextSagaContent = jest.fn();
  const { container, rerender } = render(<VideoPlayer video={video} backgroundBlur={backgroundBlur}
    creditSegments={[{ Start: 50, End: 60, Status: "APPROVED" }]} nextSagaContent={{ VideoID: 2 }} onNextSagaContent={onNextSagaContent} />);
  const media = container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 100 });
  fireEvent.durationChange(media);
  media.currentTime = 89.9; fireEvent.timeUpdate(media);
  expect(screen.queryByRole("button", { name: "Contenu suivant" })).not.toBeInTheDocument();
  media.currentTime = 90; fireEvent.timeUpdate(media);
  fireEvent.click(screen.getByRole("button", { name: "Contenu suivant" }));
  expect(onNextSagaContent).toHaveBeenCalledTimes(1);
  rerender(<VideoPlayer video={video} backgroundBlur={backgroundBlur}
    nextEpisode={{ VideoID: 15 }} onNextEpisode={onNextEpisode}
    nextSagaContent={{ VideoID: 2 }} onNextSagaContent={onNextSagaContent} />);
  expect(screen.queryByRole("button", { name: "Contenu suivant" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Épisode suivant" }));
  expect(onNextEpisode).toHaveBeenCalledTimes(1);
  expect(onNextSagaContent).toHaveBeenCalledTimes(1);
  rerender(<VideoPlayer video={video} backgroundBlur={backgroundBlur} />);
  expect(screen.queryByRole("button", { name: "Contenu suivant" })).not.toBeInTheDocument();
});

it("le lecteur tactile révèle ses contrôles au toucher sans dépendre du survol", () => {
  const { container } = render(<VideoPlayer interactionMode="tactile" video={{ VideoID: 7, CheminAcces: "test.mp4", subtitles: [] }} backgroundBlur={{ current: null }} />);
  const video = container.querySelector("video");
  fireEvent.play(video);
  const controls = screen.getByTestId("player-controls");
  expect(controls).not.toHaveClass("group-hover:opacity-100");
  expect(controls).toHaveStyle({ pointerEvents: "none" });
  fireEvent.click(screen.getByTestId("player-interaction-layer"), { clientX: 10, clientY: 10, detail: 1 });
  expect(controls).toHaveClass("opacity-100");
  expect(controls.style.pointerEvents).toBe("");
});

test.each([
  [390, 708, 390, 219],
  [844, 262, 465, 262],
])("le lecteur tactile tient dans %s × %s sans déformer la vidéo", (availableWidth, availableHeight, width, height) => {
  const widthGetter = jest.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(availableWidth);
  const heightGetter = jest.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(availableHeight);
  try {
    const view = render(<VideoPlayer video={{ VideoID: 1, CheminAcces: "test.m3u8" }} interactionMode="tactile" />);
    const frame = view.container.querySelector('[data-player-interaction="tactile"]').firstElementChild;
    expect(frame).toHaveStyle({ width: `${width}px`, height: `${height}px` });
    view.unmount();
  } finally {
    widthGetter.mockRestore();
    heightGetter.mockRestore();
  }
});


test("la télécommande déplace la lecture de 10 secondes commandes masquées et Retour ferme les commandes", () => {
  const view = render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  const player = view.container.querySelector('[data-remote-player]');
  const media = view.container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 120 });
  media.currentTime = 40;
  player.focus();
  fireEvent.keyDown(player, { key: "Escape" });
  expect(screen.getByTestId("player-controls")).toHaveAttribute("inert");
  fireEvent.keyDown(player, { key: "ArrowRight" });
  expect(media.currentTime).toBe(50);
  fireEvent.keyDown(player, { key: "ArrowLeft" });
  expect(media.currentTime).toBe(40);
  fireEvent.keyDown(player, { key: "ArrowUp" });
  expect(screen.getByTestId("player-controls")).not.toHaveAttribute("inert");
  fireEvent.click(screen.getByRole("button", { name: "Ouvrir les réglages du lecteur" }));
  fireEvent.keyDown(screen.getByRole("button", { name: "Fermer les réglages du lecteur" }), { key: "Unidentified", keyCode: 10009 });
  expect(screen.queryByRole("menu", { name: "Réglages du lecteur" })).not.toBeInTheDocument();
  expect(player).toHaveFocus();
});

test("les flèches sur les commandes remote ne déclenchent pas les raccourcis classic", () => {
  const view = render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  const media = view.container.querySelector("video");
  media.currentTime = 40;
  const play = screen.getByRole("button", { name: "Lire" }); play.focus();
  fireEvent.keyDown(play, { key: "ArrowRight" });
  expect(media.currentTime).toBe(40);
});

test("OK reprend la vidéo quand les commandes remote sont masquées", async () => {
  const view = render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  const media = view.container.querySelector("video");
  media.play = jest.fn().mockResolvedValue();
  const player = view.container.querySelector('[data-remote-player]'); player.focus();
  fireEvent.keyDown(player, { key: "Escape" });
  await act(async () => fireEvent.keyDown(player, { key: "Enter" }));
  expect(media.play).toHaveBeenCalledTimes(1);
  fireEvent.keyDown(player, { key: "Enter", repeat: true });
  expect(media.play).toHaveBeenCalledTimes(1);
});

test("le volume remote s'ouvre avec un bouton et Retour rend le focus sans masquer les commandes", () => {
  render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  expect(screen.queryByRole("slider", { name: "Volume" })).not.toBeInTheDocument();
  const button = screen.getByRole("button", { name: "Régler le volume" });
  fireEvent.click(button);
  const slider = screen.getByRole("slider", { name: "Volume" });
  expect(slider).toHaveFocus();
  fireEvent.change(slider, { target: { value: "0.5" } });
  expect(slider).toHaveValue("0.5");
  fireEvent.keyDown(slider, { key: "Escape" });
  expect(screen.queryByRole("slider", { name: "Volume" })).not.toBeInTheDocument();
  expect(button).toHaveFocus();
  expect(screen.getByTestId("player-controls")).not.toHaveAttribute("inert");
});

test("Haut et Bas relient les deux lignes remote sans modifier la progression", () => {
  const view = render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  const media = view.container.querySelector("video"); media.currentTime = 40;
  const progress = screen.getByRole("slider", { name: "Position de lecture" });
  const play = screen.getByRole("button", { name: "Lire" });
  expect(progress.closest('[data-player-progress]')).not.toBeNull();
  expect(play.closest('[data-player-actions]')).not.toBeNull();
  expect(progress.closest('[data-player-actions]')).toBeNull();
  play.focus(); fireEvent.keyDown(play, { key: "ArrowUp" });
  expect(progress).toHaveFocus();
  fireEvent.keyDown(progress, { key: "ArrowDown" });
  expect(play).toHaveFocus();
  expect(media.currentTime).toBe(40);
  const volume = screen.getByRole("button", { name: "Régler le volume" });
  volume.focus(); fireEvent.keyDown(volume, { key: "ArrowUp" });
  expect(progress).toHaveFocus();
  fireEvent.keyDown(progress, { key: "ArrowDown" });
  expect(volume).toHaveFocus();
});

test("gauche/droite restent sur la ligne des boutons remote, du son aux options", () => {
  render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  const names = ["Lire", "Régler le volume", "Lecture en boucle", "Ouvrir les réglages du lecteur", "Afficher les commandes du lecteur", "Basculer en plein écran"];
  const buttons = names.map((name) => screen.getByRole("button", { name }));
  buttons[0].focus();
  for (let i = 0; i < buttons.length - 1; i += 1) {
    fireEvent.keyDown(buttons[i], { key: "ArrowRight" });
    expect(buttons[i + 1]).toHaveFocus();
  }
  for (let i = buttons.length - 1; i > 0; i -= 1) {
    fireEvent.keyDown(buttons[i], { key: "ArrowLeft" });
    expect(buttons[i - 1]).toHaveFocus();
  }
});

test("la progression remote avance et recule de 15 secondes, en respectant les limites", () => {
  const view = render(<VideoPlayer video={{ VideoID: 14, CheminAcces: "test.m3u8", subtitles: [] }} backgroundBlur={{ current: null }} interactionMode="remote" />);
  const media = view.container.querySelector("video");
  Object.defineProperty(media, "duration", { configurable: true, value: 120 });
  media.currentTime = 40;
  const progress = screen.getByRole("slider", { name: "Position de lecture" }); progress.focus();
  fireEvent.keyDown(progress, { key: "ArrowRight" });
  expect(media.currentTime).toBe(55);
  fireEvent.keyDown(progress, { key: "ArrowLeft" });
  expect(media.currentTime).toBe(40);
  media.currentTime = 115; fireEvent.keyDown(progress, { key: "ArrowRight" });
  expect(media.currentTime).toBe(120);
  media.currentTime = 5; fireEvent.keyDown(progress, { key: "ArrowLeft" });
  expect(media.currentTime).toBe(0);
  expect(progress).toHaveFocus();
});
