import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { Box3, Matrix3, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

// Prepare once, rather than shipping a GLTF parser and sampling a mesh on phones.
// Source model and its CC BY 3.0 attribution are included in the project.
const source = await readFile(new URL('../assets/source/lee-perry-smith.glb', import.meta.url));
const buffer = source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength);
const gltf = await new GLTFLoader().parseAsync(buffer, '');
let mesh;
gltf.scene.updateMatrixWorld(true);
gltf.scene.traverse((object) => {
  if (object.isMesh && !mesh) mesh = object;
});
if (!mesh) throw new Error('No portrait mesh found.');

const bounds = new Box3().setFromObject(mesh);
const center = bounds.getCenter(new Vector3());
const scale = 4.65 / bounds.getSize(new Vector3()).y;
let seed = 2819;
const random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
  return (seed >>> 0) / 4294967296;
};
const sampler = new MeshSurfaceSampler(mesh).setRandomGenerator(random).build();
const normalMatrix = new Matrix3().getNormalMatrix(mesh.matrixWorld);
const count = 96000;
// A position (three signed 16-bit values) and a unit normal (three signed
// bytes) let the browser relight the surface as the portrait turns.
const output = Buffer.alloc(8 + count * 9);
output.write('BX02', 0);
output.writeUInt32LE(count, 4);
const point = new Vector3();
const normal = new Vector3();
for (let i = 0; i < count; i++) {
  // Allocate most of the samples to the head and the visible profile.
  do {
    sampler.sample(point, normal);
    point.applyMatrix4(mesh.matrixWorld).sub(center).multiplyScalar(scale);
    normal.applyNormalMatrix(normalMatrix);
  } while (point.y < -1.2 || normal.x < -0.72 || (point.y < 0 && random() > 0.34));
  for (let axis = 0; axis < 3; axis++) {
    output.writeInt16LE(Math.round(point.getComponent(axis) * 10000), 8 + i * 9 + axis * 2);
    output.writeInt8(Math.round(normal.getComponent(axis) * 127), 14 + i * 9 + axis);
  }
}
await mkdir(new URL('../public/models/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/models/profile.bin', import.meta.url), output);
console.log(
  `Prepared ${count.toLocaleString()} portrait points (${output.byteLength.toLocaleString()} bytes).`,
);
