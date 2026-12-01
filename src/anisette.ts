import { useStore } from "./StoreContext";

export const anisetteServers = [
  ["mac-ani.jkcoxson.com", "Jkcoxson"],
  ["ani.iloader.app", "iloader"],
  ["new.ani.sidestore.io", "SideStore (.io)"],
  ["ani3.stikstore.app", "StikStore"],
];

// Upstream's new preference key retires both the Android and Windows servers.
export const useAnisetteServer = () =>
  useStore<string>("anisetteServer3-1", anisetteServers[0][0]);
