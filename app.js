import { scene, lanes, nodes, edges, required } from './graph.js';

const viewport = document.querySelector('#viewport');
const world = document.querySelector('#world');
const nodeLayer = document.querySelector('#nodes');
const connections = document.querySelector('#connections');
const laneById = new Map(lanes.map(lane => [lane.id, lane]));
const elements = new Map();
const svgNamespace = 'http://www.w3.org/2000/svg';

function element(tag, className, text) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (text) result.textContent = text;
  return result;
}

for (const lane of lanes) {
  const label = element('div', 'lane-label');
  label.style.top = `${lane.y}px`;
  label.style.setProperty('--lane', lane.color);
  label.append(element('strong', '', lane.label));
  nodeLayer.append(label);
}

for (const node of nodes) {
  const card = element('article', `node ${node.kind}`);
  card.id = node.id;
  card.style.left = `${node.x}px`;
  card.style.top = `${node.y}px`;
  if (node.lane) card.style.setProperty('--lane', laneById.get(node.lane).color);
  if (node.incoming) card.append(element('span', 'incoming', node.incoming));
  if (node.number) card.append(element('span', 'number', node.number));
  if (node.kind === 'outcome') card.append(element('div', 'eyebrow', 'THE DESIRED EVENT / 08:42'));
  card.append(element('h2', '', node.title), element('p', '', node.description));
  nodeLayer.append(card);
  elements.set(node.id, card);
}

const junctionCenter = { x: 1154, y: 590 };
const junction = element('div', 'junction');
junction.style.top = `${junctionCenter.y - 15}px`;
const junctionLabel = element('div', 'junction-label', 'ALL FOUR ALIGN');
junctionLabel.style.top = `${junctionCenter.y - 53}px`;
nodeLayer.append(junction, junctionLabel);

function anchor(id, side) {
  const card = elements.get(id);
  return {
    x: card.offsetLeft + (side === 'right' ? card.offsetWidth : 0),
    y: card.offsetTop + card.offsetHeight / 2,
  };
}

function drawPath(start, end, color, markerId) {
  const path = document.createElementNS(svgNamespace, 'path');
  const bend = Math.max(35, (end.x - start.x) * 0.5);
  path.setAttribute('d', `M ${start.x} ${start.y} C ${start.x + bend} ${start.y}, ${end.x - bend} ${end.y}, ${end.x} ${end.y}`);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-opacity', '0.65');
  path.setAttribute('marker-end', `url(#${markerId})`);
  connections.append(path);
}

function drawConnections() {
  connections.replaceChildren();
  const definitions = document.createElementNS(svgNamespace, 'defs');
  for (const lane of [...lanes, { id: 'final', color: '#7a826b' }]) {
    const marker = document.createElementNS(svgNamespace, 'marker');
    for (const [key, value] of Object.entries({ id: `arrow-${lane.id}`, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' })) marker.setAttribute(key, value);
    const arrow = document.createElementNS(svgNamespace, 'path');
    arrow.setAttribute('d', 'M 1 1 L 9 5 L 1 9');
    arrow.setAttribute('fill', 'none');
    arrow.setAttribute('stroke', lane.color);
    arrow.setAttribute('stroke-width', '1.5');
    marker.append(arrow);
    definitions.append(marker);
  }
  connections.append(definitions);
  for (const [source, target] of edges) {
    const lane = laneById.get(nodes.find(node => node.id === source).lane);
    drawPath(anchor(source, 'right'), anchor(target, 'left'), lane.color, `arrow-${lane.id}`);
  }
  for (const id of required) {
    const lane = laneById.get(nodes.find(node => node.id === id).lane);
    drawPath(anchor(id, 'right'), { x: junctionCenter.x - 22, y: junctionCenter.y }, lane.color, `arrow-${lane.id}`);
  }
  drawPath({ x: junctionCenter.x + 22, y: junctionCenter.y }, anchor('spill', 'left'), '#7a826b', 'arrow-final');
}

let scale = 1;
let offset = { x: 0, y: 0 };
const pointers = new Map();
let hasNavigated = false;

function renderCamera() {
  world.style.transform = `translate(${offset.x}px, ${offset.y}px) scale(${scale})`;
}

function fit() {
  scale = Math.min((viewport.clientWidth - 48) / scene.width, (viewport.clientHeight - 32) / scene.height, 1);
  offset = { x: (viewport.clientWidth - scene.width * scale) / 2, y: (viewport.clientHeight - scene.height * scale) / 2 };
  renderCamera();
}

function openingView() {
  scale = Math.min(1, Math.max(0.7, (viewport.clientWidth - 64) / scene.width));
  offset = { x: viewport.clientWidth - 32 - scene.width * scale, y: 16 };
  renderCamera();
}

viewport.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  hasNavigated = true;
  viewport.setPointerCapture(event.pointerId);
  viewport.classList.add('dragging');
  viewport.focus({ preventScroll: true });
});

function gesture() {
  const [first, second] = pointers.values();
  const bounds = viewport.getBoundingClientRect();
  return {
    x: (second ? (first.x + second.x) / 2 : first.x) - bounds.left,
    y: (second ? (first.y + second.y) / 2 : first.y) - bounds.top,
    distance: second ? Math.hypot(second.x - first.x, second.y - first.y) : 0,
  };
}

function zoomAt(point, nextScale, previousPoint = point) {
  const clampedScale = Math.min(2, Math.max(0.18, nextScale));
  const ratio = clampedScale / scale;
  offset = { x: point.x - (previousPoint.x - offset.x) * ratio, y: point.y - (previousPoint.y - offset.y) * ratio };
  scale = clampedScale;
  renderCamera();
}

viewport.addEventListener('pointermove', event => {
  if (!pointers.has(event.pointerId)) return;
  const previous = gesture();
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  const current = gesture();
  zoomAt(current, previous.distance > 0 ? scale * current.distance / previous.distance : scale, previous);
});

function stopDrag(event) {
  pointers.delete(event.pointerId);
  if (pointers.size === 0) viewport.classList.remove('dragging');
}
viewport.addEventListener('pointerup', stopDrag);
viewport.addEventListener('pointercancel', stopDrag);
viewport.addEventListener('lostpointercapture', stopDrag);

viewport.addEventListener('wheel', event => {
  event.preventDefault();
  hasNavigated = true;
  const bounds = viewport.getBoundingClientRect();
  const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
  zoomAt(point, scale * Math.exp(-delta * 0.002));
}, { passive: false });

viewport.addEventListener('keydown', event => {
  const movement = { ArrowLeft: [70, 0], ArrowRight: [-70, 0], ArrowUp: [0, 70], ArrowDown: [0, -70] }[event.key];
  if (event.key === 'Home') {
    event.preventDefault();
    hasNavigated = false;
    fit();
  } else if (movement) {
    event.preventDefault();
    hasNavigated = true;
    offset.x += movement[0];
    offset.y += movement[1];
    renderCamera();
  }
});

window.addEventListener('resize', () => { if (!hasNavigated) openingView(); });
document.fonts.ready.then(drawConnections);
drawConnections();
openingView();
