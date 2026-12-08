'use strict';

const byId = id => document.getElementById(id);
const storageKey = 'derecho-administrativo-final:v1';
const questions = questionGroups.flatMap((group, topic) =>
  group.map(([prompt, correct, second, third, explanation, source], number) => ({
    id: topic * 7 + number,
    topic, prompt, options: [correct, second, third], explanation, source,
  }))
);
const flashcards = studyTopics.flatMap((topic, index) => topic.flash.map(([question, answer]) => ({
  topic: index, question, answer,
})));

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    return {};
  }
}

const saved = readProgress();
const progress = {
  studied: Array.isArray(saved.studied) ? saved.studied.filter(id => studyTopics.some(topic => topic.id === id)) : [],
  activeTopic: Number.isInteger(saved.activeTopic) && studyTopics[saved.activeTopic] ? saved.activeTopic : 0,
  drafts: saved.drafts && typeof saved.drafts === 'object' ? saved.drafts : {},
  best: Number.isInteger(saved.best) && saved.best >= 0 && saved.best <= questions.length ? saved.best : null,
  round: validRound(saved.round) ? saved.round : null,
};

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Practice still works when the browser disallows local storage.
  }
}

function make(tag, className, copy) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (copy !== undefined) element.textContent = copy;
  return element;
}

function button(label, style, onClick) {
  const action = make('button', 'button ' + style, label);
  action.type = 'button';
  action.addEventListener('click', onClick);
  return action;
}

function renderTopic(focus = false) {
  const topic = studyTopics[progress.activeTopic];
  const nav = byId('topic-list');
  const lesson = byId('topic-article');
  nav.replaceChildren(...studyTopics.map((entry, index) => {
    const link = make('a', 'topic-link');
    link.href = '#topic-article';
    if (index === progress.activeTopic) link.setAttribute('aria-current', 'true');
    link.append(make('span', '', entry.name), make('small', '', entry.short));
    if (progress.studied.includes(entry.id)) {
      const check = make('span', 'topic-state', '✓');
      check.setAttribute('aria-label', 'Estudiado');
      link.append(check);
    }
    link.addEventListener('click', event => {
      event.preventDefault();
      progress.activeTopic = index;
      persist();
      renderTopic(true);
    });
    return link;
  }));

  const title = make('h3', '', topic.name);
  title.id = 'lesson-title';
  const points = make('ul', 'lesson-points');
  for (const [label, explanation] of topic.points) {
    const row = make('li');
    row.append(make('strong', '', label), make('span', '', explanation));
    points.append(row);
  }
  const note = make('aside', 'lesson-note');
  note.append(make('strong', '', topic.note[0]), make('p', '', topic.note[1]));
  const studied = progress.studied.includes(topic.id);
  const actions = make('div', 'actions');
  actions.append(button(studied ? '✓ Tema estudiado' : 'Marcar como estudiado', studied ? 'outline' : 'primary', () => {
    progress.studied = studied ? progress.studied.filter(id => id !== topic.id) : [...progress.studied, topic.id];
    persist();
    renderTopic();
    lesson.querySelector('button').focus();
  }));
  actions.firstChild.setAttribute('aria-pressed', String(studied));
  if (progress.activeTopic < studyTopics.length - 1) {
    actions.append(button('Siguiente tema', 'text-button', () => {
      progress.activeTopic += 1;
      persist();
      renderTopic(true);
    }));
  }
  lesson.replaceChildren(
    make('p', 'eyebrow', 'Apuntes del curso'), title, make('p', 'lead', topic.intro),
    points, note, make('p', 'lesson-source', topic.ref), actions,
  );
  byId('topic-count').textContent = progress.studied.length + ' de ' + studyTopics.length + ' temas estudiados';
  byId('topic-progress').value = progress.studied.length;
  if (focus) lesson.focus();
}

let flashIndex = 0;
let flashVisible = false;
function renderFlash() {
  const filter = byId('flash-filter').value;
  const set = filter === 'all' ? flashcards : flashcards.filter(card => card.topic === Number(filter));
  const card = set[flashIndex];
  byId('flash-topic').textContent = studyTopics[card.topic].name;
  byId('flash-count').textContent = (flashIndex + 1) + ' de ' + set.length;
  byId('flash-question').textContent = card.question;
  byId('flash-answer').textContent = card.answer;
  byId('flash-answer').hidden = !flashVisible;
  byId('flash-toggle').textContent = flashVisible ? 'Ocultar respuesta' : 'Ver respuesta';
  byId('flash-toggle').setAttribute('aria-expanded', String(flashVisible));
  byId('flash-prev').disabled = flashIndex === 0;
  byId('flash-next').disabled = flashIndex === set.length - 1;
}

function renderCases() {
  const list = byId('case-list');
  list.replaceChildren(...studyCases.map((entry, index) => {
    const article = make('article', 'case card');
    const heading = make('h3', '', entry.title);
    const label = make('label', '', 'Tu respuesta');
    const draft = make('textarea');
    draft.id = 'draft-' + index;
    label.htmlFor = draft.id;
    draft.placeholder = 'Figura, regla, aplicación y conclusión';
    draft.maxLength = 3500;
    draft.value = typeof progress.drafts[index] === 'string' ? progress.drafts[index] : '';
    draft.addEventListener('input', () => {
      progress.drafts[index] = draft.value;
      persist();
    });
    const key = make('details');
    const solutions = make('ol');
    solutions.append(...entry.answer.map(step => make('li', '', step)));
    key.append(make('summary', '', 'Ver pauta de respuesta'), solutions);
    const topic = entry.topic === null ? 'Caso integrador' : studyTopics[entry.topic].name;
    article.append(make('p', 'eyebrow', topic), heading, make('p', '', entry.facts), label, draft, key);
    return article;
  }));
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function validRound(round) {
  if (!round || !['quick', 'full', 'retry'].includes(round.mode)) return false;
  if (!Array.isArray(round.items) || !round.items.length || !Array.isArray(round.answers)) return false;
  if (!round.items.every(item => Number.isInteger(item?.id) && questions[item.id] && Array.isArray(item.options) && [...item.options].sort().join() === '0,1,2')) return false;
  if (!Number.isInteger(round.index) || round.index < 0 || round.index >= round.items.length) return false;
  if (![round.index, round.index + 1].includes(round.answers.length) || !round.answers.every(choice => [0, 1, 2].includes(choice))) return false;
  return typeof round.done === 'boolean' && (!round.done || round.answers.length === round.items.length);
}

function startRound(mode, retryIds = []) {
  let order = retryIds;
  if (mode !== 'retry') {
    const rounds = mode === 'quick' ? 2 : 7;
    const groups = questionGroups.map((group, topic) => shuffle(group.map((_, index) => topic * 7 + index)));
    order = Array.from({ length: rounds }, (_, index) => shuffle(groups.map(group => group[index]))).flat();
  }
  progress.round = {
    mode,
    items: order.map(id => ({ id, options: shuffle([0, 1, 2]) })),
    index: 0,
    answers: [],
    done: false,
  };
  persist();
  renderQuiz(true);
}

const quiz = byId('quiz');
const letters = ['A', 'B', 'C'];

function score(round) {
  return round.answers.filter(answer => answer === 0).length;
}

function renderQuiz(focus = false) {
  const record = byId('best-record');
  record.hidden = progress.best === null;
  if (progress.best !== null) record.textContent = 'Mejor simulacro · ' + progress.best + ' de ' + questions.length;
  if (!progress.round) {
    const modes = make('div', 'quiz-mode');
    modes.append(
      button('Ronda rápida · 10', 'outline', () => startRound('quick')),
      button('Simulacro completo · 35', 'primary', () => startRound('full')),
    );
    quiz.replaceChildren(
      make('h3', '', 'Elige cómo practicar'),
      make('p', 'count', 'La ronda rápida incluye dos preguntas por tema. El simulacro completo incluye siete.'),
      modes,
    );
  } else if (progress.round.done) {
    renderResults(progress.round);
  } else {
    renderQuestion(progress.round);
  }
  if (focus) quiz.querySelector('h3').focus();
}

function accessibleTitle(text) {
  const title = make('h3', '', text);
  title.tabIndex = -1;
  return title;
}

function renderQuestion(round) {
  const item = round.items[round.index];
  const question = questions[item.id];
  const selected = round.answers[round.index];
  const answered = selected !== undefined;
  const stats = make('div', 'quiz-top');
  stats.append(
    make('span', 'count', 'Pregunta ' + (round.index + 1) + ' de ' + round.items.length),
    make('span', 'count', score(round) + ' aciertos'),
  );
  const bar = make('progress');
  bar.max = round.items.length;
  bar.value = round.answers.length;
  bar.setAttribute('aria-label', 'Preguntas respondidas');
  const options = make('ol', 'answer-set');
  item.options.forEach((option, position) => {
    const row = make('li');
    const prefix = make('strong', '', letters[position] + '.');
    const text = make('span', '', question.options[option]);
    if (!answered) {
      const choice = make('button', 'choice');
      choice.type = 'button';
      choice.append(prefix, text);
      choice.addEventListener('click', () => {
        if (round !== progress.round || round.answers.length !== round.index) return;
        round.answers.push(option);
        persist();
        renderQuiz();
        quiz.querySelector('.quiz-feedback').focus();
      });
      row.append(choice);
    } else {
      const style = option === 0 ? ' correct' : option === selected ? ' wrong' : '';
      const choice = make('div', 'choice' + style);
      choice.append(prefix, text);
      if (style) choice.append(make('span', 'choice-marker', option === 0 ? '✓' : '✗'));
      row.append(choice);
    }
    options.append(row);
  });
  const heading = accessibleTitle(question.prompt);
  quiz.replaceChildren(stats, bar, make('p', 'eyebrow', studyTopics[question.topic].name), heading, options);
  if (answered) {
    const review = make('div', 'quiz-feedback');
    review.tabIndex = -1;
    review.append(
      make('strong', '', selected === 0 ? '¡Correcto!' : 'La respuesta correcta es ' + letters[item.options.indexOf(0)] + '.'),
      make('p', '', question.explanation),
      make('p', 'count', question.source),
    );
    const last = round.index === round.items.length - 1;
    const next = button(last ? 'Ver resultado' : 'Siguiente pregunta', 'primary', () => {
      if (last) {
        round.done = true;
        if (round.mode === 'full') progress.best = Math.max(progress.best ?? 0, score(round));
      } else {
        round.index += 1;
      }
      persist();
      renderQuiz(true);
    });
    quiz.append(review, next);
  }
}

function renderResults(round) {
  const count = score(round);
  const missed = round.items.filter((_, index) => round.answers[index] !== 0);
  const topics = studyTopics.map(() => ({ answered: 0, correct: 0 }));
  round.items.forEach(({ id }, index) => {
    const topic = topics[questions[id].topic];
    topic.answered += 1;
    topic.correct += Number(round.answers[index] === 0);
  });
  const list = make('ul', 'results-list');
  topics.forEach(({ answered, correct }, index) => {
    if (!answered) return;
    const row = make('li');
    row.append(make('span', '', studyTopics[index].name), make('strong', '', correct + '/' + answered));
    list.append(row);
  });
  const actions = make('div', 'actions');
  if (missed.length) {
    actions.append(button('Repasar mis errores', 'primary', () => startRound('retry', shuffle(missed.map(item => item.id)))));
  }
  actions.append(button('Elegir otra ronda', 'outline', () => {
    progress.round = null;
    persist();
    renderQuiz();
    quiz.querySelector('button').focus();
  }));
  quiz.replaceChildren(
    accessibleTitle(count + ' de ' + round.items.length + ' respuestas correctas'),
    make('p', 'count', missed.length ? 'Usa el resultado por tema para decidir qué repasar.' : '¡Acertaste todas las preguntas de esta ronda!'),
    list,
    actions,
  );
}

renderTopic();
const filter = byId('flash-filter');
studyTopics.forEach((topic, index) => {
  const option = make('option', '', topic.name);
  option.value = index;
  filter.append(option);
});
filter.addEventListener('change', () => {
  flashIndex = 0;
  flashVisible = false;
  renderFlash();
});
byId('flash-toggle').addEventListener('click', () => {
  flashVisible = !flashVisible;
  renderFlash();
});
byId('flash-prev').addEventListener('click', () => {
  flashIndex -= 1;
  flashVisible = false;
  renderFlash();
});
byId('flash-next').addEventListener('click', () => {
  flashIndex += 1;
  flashVisible = false;
  renderFlash();
});
renderFlash();
renderCases();
renderQuiz();
byId('source-list').replaceChildren(...studySources.map(([name, href]) => {
  const link = make('a', '', name);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}));
