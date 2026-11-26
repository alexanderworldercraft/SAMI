import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import AdminVideoManager from "./AdminVideoManager";
import AdminSeriesManager from "./AdminSeriesManager";
import PersonLinkContentForm from "./PersonLinkContentForm";
import api from "../services/api";

jest.mock("../services/api", () => ({
  __esModule: true,
  default: { get: jest.fn(), put: jest.fn(), post: jest.fn() },
}));

beforeEach(() => {
  jest.clearAllMocks();
  global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  Element.prototype.scrollIntoView = jest.fn();
});

const genres = [{ GenreID: 1, Nom: "FR" }, { GenreID: 2, Nom: "Aventure" }];

test.each([
  ["vidéo", AdminVideoManager, "/videos/admin", "/videos/7", { VideoID: 7, Titre: "Contenu test" }],
  ["série", AdminSeriesManager, "/series", "/series/7", { SeriesID: 7, Titre: "Contenu test" }],
])("sauvegarde un changement d’ordre seul pour une %s et le conserve au rechargement", async (_, Manager, listUrl, detailUrl, item) => {
  let savedGenres = [...genres];
  api.get.mockImplementation(async (url) => {
    if (url === listUrl) return { data: [item] };
    if (url === "/genres") return { data: genres };
    if (url === `${detailUrl}/genres`) return { data: savedGenres };
    if (url === detailUrl) return { data: item.VideoID ? { video: item } : { ...item, Genres: savedGenres } };
    throw new Error(`Unexpected URL: ${url}`);
  });
  api.put.mockImplementation(async (url, payload) => {
    savedGenres = payload.GenreIDs.map((id) => genres.find((genre) => genre.GenreID === id));
    return { data: {} };
  });
  render(<Manager />);
  fireEvent.click(await screen.findByRole("button", { name: /Rechercher une (vidéo|série)/i }));
  fireEvent.click(await screen.findByRole("option", { name: /Contenu test/ }));
  fireEvent.click(await screen.findByRole("button", { name: "Monter Aventure" }));
  let rows = within(screen.getByRole("list", { name: "Ordre des genres" })).getAllByRole("listitem");
  expect(rows[0]).toHaveTextContent("AventurePrincipal");
  expect(screen.getByRole("button", { name: "Monter Aventure" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Descendre FR" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Enregistrer les modifications" }));
  await waitFor(() => expect(api.put).toHaveBeenCalledWith(`${detailUrl}/genres`, { GenreIDs: [2, 1] }));
  await waitFor(() => expect(api.get.mock.calls.filter(([url]) => url === detailUrl).length).toBeGreaterThan(1));
  await screen.findByRole("button", { name: "Monter Aventure" });
  rows = within(screen.getByRole("list", { name: "Ordre des genres" })).getAllByRole("listitem");
  expect(rows[0]).toHaveTextContent("AventurePrincipal");
});

test("mélange films et séries par date d’ajout décroissante et garde les dates absentes en dernier", async () => {
  api.get.mockImplementation(async (url) => ({ data: url === "/users/me" ? { GradeID: 1 }
    : url === "/videos/admin" ? [
      { VideoID: 1, Titre: "Ancien", CreateDate: "2020-01-01" },
      { VideoID: 2, Titre: "Z récent", CreateDate: "2026-11-26" },
      { VideoID: 3, Titre: "Sans date", CreateDate: null },
      { VideoID: 4, Titre: "Épisode", SaisonID: 1, CreateDate: "2026-11-27" },
    ] : [{ SeriesID: 5, Titre: "Série", CreateDate: "2026-11-25" }] }));
  render(<PersonLinkContentForm personId={7} />);
  fireEvent.click(await screen.findByRole("button", { name: /Choisir un film/ }));
  await screen.findByRole("option", { name: /Z récent/ });
  expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
    "Z récentFilm #2", "SérieSérie #5", "AncienFilm #1", "Sans dateFilm #3",
  ]);
  fireEvent.change(screen.getByPlaceholderText("Rechercher un film ou une série..."), { target: { value: "Série" } });
  expect(screen.getAllByRole("option")).toHaveLength(1);
});
