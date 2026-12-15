import { createScene } from './scene.js';

let render;
self.onmessage = ({ data }) => {
  if (data.canvas) {
    render = createScene(data.canvas, data.sky, data.buffer);
    return;
  }
  render(data);
  self.postMessage('ready');
};
