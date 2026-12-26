import { getLessons } from './lessons.js';
import { loadCase } from './cases.js';
import { completeCode } from './code-stage.js';
import { codeBlock, announce, svgIcon } from './components.js';
import { createMap } from '../map/route-map.js';
import { intro, pipeline, population, fitness, replacement } from './basic-stages.js';
import { result } from './result-stage.js';
import { dataset } from './dataset-stage.js';
import { selection } from './selection-stage.js';
import { crossing } from './crossover-stage.js';
import { foundation } from './foundation-stage.js';
import { mutation } from './mutation-stage.js';
import { evolution } from './evolution-stage.js';
import { sources } from './sources-stage.js';
import { fitnessProof } from './fitness-proof-stage.js';
import { coxProof } from './cox-proof-stage.js';

const $ = selector => document.querySelector(selector);
const stages = {
  problema: intro,
  pipeline,
  dataset,
  poblacion: population,
  fitness,
  seleccion: selection,
  cruce: crossing,
  'fundamento-cox': foundation,
  'supervivencia-esquemas': coxProof,
  mutacion: mutation,
  reemplazo: replacement,
  'mejora-fitness': fitnessProof,
  evolucion: evolution,
  resultado: result,
  codigo: completeCode,
  fuentes: sources
};
let lessons = [];
let index = 0;
let cleanup = () => {};
let context;

function lessonIndex(id) {
  return lessons.findIndex(lesson => lesson.id === id);
}

function renderFormula(lesson) {
  if (!lesson.formula) return '';
  return `<div class="formula-panel"><div id="formula"></div></div>`;
}

function renderCopy(lesson) {
  $('#slide-title').innerHTML = lesson.title.replace('\n', '<br>');
  $('#slide-lead').textContent = lesson.lead ?? '';
  $('#slide-lead').hidden = !lesson.lead;
  const insight = lesson.insight ? `<p class="insight">${lesson.insight}</p>` : '';
  $('#lesson-detail').innerHTML = index === 0
    ? `<div class="hero-actions"><button class="primary" data-lesson="pipeline">Comenzar exposición ${svgIcon('arrow')}</button><span>${lessons.length} diapositivas<br> Lima y Estambul</span></div><p class="hero-fact">${context.profile.searchSpace} <span>órdenes posibles con ${context.profile.startName} como inicio</span></p>`
    : `${insight}${renderFormula(lesson)}${lesson.formulaCaption ? `<p class="formula-caption">${lesson.formulaCaption}</p>` : ''}`;
  $('#lesson-bottom').innerHTML = lesson.code ? codeBlock(lesson) : lesson.references
    ? `<div class="hero-reference"><span>${lesson.referenceLabel || 'Teoría del reordenamiento y operador aplicado'}</span>${lesson.references.map(reference => `<a href="${reference.url}" target="_blank" rel="noreferrer">${reference.title} ↗</a>`).join('')}</div>`
    : `<div class="hero-reference"><span>Basado en Şehab y Turan (2024)</span><a href="https://doi.org/10.7717/peerj-cs.2340" target="_blank" rel="noreferrer">PeerJ Computer Science · e2340 ↗</a></div>`;
  if (lesson.formula && window.katex) {
    window.katex.render(lesson.formula, $('#formula'), { displayMode: true, throwOnError: true });
  }
}

function renderNavigation() {
  $('#slide-count').textContent = `${String(index + 1).padStart(2, '0')} / ${lessons.length}`;
  $('#previous').disabled = index === 0;
  $('#next').disabled = index === lessons.length - 1;
  $('#progress').style.width = `${(index + 1) / lessons.length * 100}%`;
  for (const button of document.querySelectorAll('[data-slide]')) {
    const current = +button.dataset.slide === index;
    button.classList.toggle('active', current);
    if (current) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
  }
  document.title = `${lessons[index].label} · Atlas GA · ${context.profile.shortCity}`;
}

function renderNotes() {
  $('#notes-slide').textContent = `${String(index + 1).padStart(2, '0')} · ${lessons[index].label}`;
  const sentences = lessons[index].notes.split(/(?<=\.) (?=[A-ZÁÉÍÓÚ])/);
  $('#notes-copy').replaceChildren(...sentences.map(text => {
    const p = document.createElement('p'); p.textContent = text; return p;
  }));
}

function go(nextIndex, focus = false) {
  if (!context) return;
  cleanup();
  index = Math.max(0, Math.min(lessons.length - 1, nextIndex));
  $('#presentation').className = `presentation slide-${lessons[index].id}`;
  $('#map-title').textContent = index === 0 ? context.profile.city : lessons[index].label + ' · ' + context.profile.shortCity;
  renderCopy(lessons[index]); renderNavigation(); renderNotes();
  cleanup = stages[lessons[index].id](context) || (() => {});
  history.replaceState(null, '', `?caso=${context.profile.id}#${lessons[index].id}`);
  context.map.dismiss();
  context.map.highlight(null);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('.lesson').animate([{ opacity: 0.7, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 350, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  if (focus) $(lessons[index].id === 'codigo' ? '#execution-code-title' : '#slide-title').focus({ preventScroll: true });
  announce(`Diapositiva ${index + 1} de ${lessons.length}: ${lessons[index].label}`);
}

function toggleNotes(open = $('#notes').hidden) {
  $('#notes').hidden = !open;
  $('#notes-button').setAttribute('aria-expanded', open);
  if (open) { toggleContents(false); $('#close-notes').focus(); } else $('#notes-button').focus();
}
function toggleContents(open = $('#contents').hidden) {
  $('#contents').hidden = !open;
  $('#contents-button').setAttribute('aria-expanded', open);
  if (open) { $('#notes').hidden = true; $('#notes-button').setAttribute('aria-expanded', 'false'); $('#contents-list button').focus(); }
}
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { announce('La pantalla completa no está disponible en este navegador.'); }
}

function bindControls() {
  $('#previous').onclick = () => go(index - 1, true);
  $('#next').onclick = () => go(index + 1, true);
  $('#notes-button').onclick = () => toggleNotes();
  $('#close-notes').onclick = () => toggleNotes(false);
  $('#contents-button').onclick = () => toggleContents();
  $('#close-contents').onclick = () => { toggleContents(false); $('#contents-button').focus(); };
  $('#fullscreen').onclick = fullscreen;
  $('#case-select').onchange = event => switchCase(event.target.value);
  $('#map-labels').onclick = event => {
    const show = event.target.getAttribute('aria-pressed') !== 'true';
    event.target.setAttribute('aria-pressed', show); context.map.labels(show);
  };
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-lesson], [data-slide]');
    if (!target) return;
    toggleContents(false);
    go(target.dataset.lesson ? lessonIndex(target.dataset.lesson) : +target.dataset.slide, true);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!$('#notes').hidden) toggleNotes(false);
      if (!$('#contents').hidden) { toggleContents(false); $('#contents-button').focus(); }
      context?.map.dismiss(); return;
    }
    if (event.target.closest('input,select,textarea,[contenteditable],pre,#map,.museum-card,.map-expansion,.stage') || event.ctrlKey || event.altKey || event.metaKey) return;
    if (['ArrowRight', 'PageDown'].includes(event.key) || (event.key === ' ' && !event.target.closest('button,a,[role="button"]'))) { event.preventDefault(); go(index + 1, true); }
    if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); go(index - 1, true); }
    if (event.key === 'Home') go(0, true);
    if (event.key === 'End') go(lessons.length - 1, true);
    if (event.key.toLowerCase() === 'n') toggleNotes();
    if (event.key.toLowerCase() === 'f') fullscreen();
  });
  window.addEventListener('hashchange', () => {
    const found = lessonIndex(location.hash.slice(1));
    if (found >= 0) go(found);
  });
}

function renderIndex() {
  $('#timeline').innerHTML = lessons.map((lesson, i) => `<button data-slide="${i}" title="${i + 1}. ${lesson.label}" aria-label="Ir a ${lesson.label}"><span>${String(i + 1).padStart(2, '0')}</span><span class="timeline-label">${lesson.label}</span></button>`).join('');
  $('#contents-list').innerHTML = lessons.map((lesson, i) => `<button data-slide="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${lesson.label}</button>`).join('');
}

async function switchCase(id, initial = false) {
  const selector = $('#case-select');
  selector.disabled = true;
  cleanup();
  announce('Cargando el caso seleccionado.');
  try {
    const data = await loadCase(id);
    context?.map.destroy();
    context = { ...data, stage: $('#stage'), map: createMap($('#map'), data.museums, data.basemap, data.profile, data.routes, data.information) };
    $('#map-model').textContent = data.routes ? 'Automóvil · sin tráfico en vivo' : 'Conexiones esquemáticas · no trazado vial';
    $('#routing-credit').hidden = !data.routes;
    lessons = getLessons(data.profile);
    selector.value = data.profile.id;
    $('#map-labels').setAttribute('aria-pressed', 'false');
    renderIndex();
    if (initial) {
      const requested = lessonIndex(location.hash.slice(1));
      index = requested >= 0 ? requested : 0;
    }
    go(index);
    $('#case-status').textContent = '';
  } catch (error) {
    console.error(error);
    if (initial) $('#load-error').hidden = false;
    else {
      selector.value = context.profile.id;
      $('#case-status').textContent = 'No se cargó el caso. Vuelve a seleccionarlo.';
      announce('No se pudo cambiar de caso. Vuelve a intentarlo.');
    }
  } finally { selector.disabled = false; }
}

bindControls();
switchCase(new URLSearchParams(location.search).get('caso') || 'lima', true);
