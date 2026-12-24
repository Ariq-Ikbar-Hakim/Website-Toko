import { MathUtils, type Camera } from "three";
import { HEIGHT } from "./KeychainModel";

/** Ruang untuk satu gantungan yang berputar penuh, dengan sedikit jarak di tepinya. */
const ROOM = { width: 3.3, height: HEIGHT * 1.1 };

/** Jarak kamera (fov 30) supaya satu gantungan selalu muat utuh, apa pun bentuk kanvasnya. */
export function fitCamera(camera: Camera, size: { width: number; height: number }) {
  const half = Math.tan(MathUtils.degToRad(15));
  camera.position.set(0, 0, Math.max(ROOM.height, ROOM.width / (size.width / size.height)) / 2 / half + 0.4);
  camera.lookAt(0, 0, 0);
}
