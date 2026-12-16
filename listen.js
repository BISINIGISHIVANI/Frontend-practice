'use strict';

const main = document.querySelector('main');
const notes = [...main.querySelectorAll(':scope > article')];

const lessonQuizzes = [
  {
    lessonFile: 'Paper_I_Lesson_01_Number_Series.md',
    quizFile: 'quizzes/Paper_I_Lesson_01_Quiz.md',
    version: 2
  },
  {
    lessonFile: 'Paper_I_Analytical_Ability_Statements_and_Conclusions.md',
    quizFile: 'quizzes/Paper_I_Statements_and_Conclusions_Quiz.md',
    version: 1
  },
  {
    lessonFile: 'Paper_I_Analytical_Ability_Statements_and_Assumptions.md',
    quizFile: 'quizzes/Paper_I_Statements_and_Assumptions_Quiz.md',
    version: 1
  },
  {
    lessonFile: 'Paper_I_Analytical_Ability_Cause_and_Effect.md',
    quizFile: 'quizzes/Paper_I_Cause_and_Effect_Quiz.md',
    version: 1
  }
];

const course = notes.find(note => note.id === 'note-Paper_I_Course.md');
const reasoning = [...(course?.querySelectorAll('h2') ?? [])]
  .find(heading => heading.textContent === 'Logical Reasoning');

if (reasoning) {
  const picker = document.createElement('p');
  const label = document.createElement('label');
  const select = document.createElement('select');
  label.textContent = 'Open a topic ';
  select.add(new Option('Choose a topic', '', true, true));
  select.options[0].disabled = true;
  for (const link of reasoning.nextElementSibling.querySelectorAll('a')) {
    select.add(new Option(link.textContent, link.getAttribute('href')));
  }
  select.addEventListener('change', () => window.location.assign(select.value));
  label.append(select);
  picker.append(label);
  reasoning.after(picker);
}

function showQuizProgress(lessonFile, progressKey) {
  const saved = localStorage.getItem(progressKey);
  return [...main.querySelectorAll(`a[href="/?file=${lessonFile}"]`)].map(link => {
    const result = document.createElement('span');
    result.textContent = saved ? ` — Completed · Latest score ${saved}` : ' — Ready to start';
    link.after(result);
    return result;
  });
}

function addLessonQuiz(quiz, progressKey, progressLabels) {
  const headings = [...quiz.querySelectorAll('h2')];
  const practice = headings.find(heading => heading.textContent === 'Practice quiz');
  const questions = [...practice.nextElementSibling.children];
  const answerLink = practice.nextElementSibling.nextElementSibling.querySelector('a');
  const form = document.createElement('form');
  const result = document.createElement('p');
  result.setAttribute('role', 'status');
  const saved = localStorage.getItem(progressKey);
  if (saved) result.textContent = `Completed. Latest score ${saved}.`;

  questions.forEach((question, index) => {
    const group = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = `${index + 1}. ${question.querySelector('p')?.textContent ?? question.firstChild.textContent.trim()}`;
    group.append(legend);
    for (const option of question.querySelectorAll('ul > li')) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `question-${index}`;
      input.value = option.textContent.trim();
      input.required = true;
      label.append(input, ` ${input.value}`);
      group.append(label, document.createElement('br'));
    }
    form.append(group);
  });

  const submit = document.createElement('button');
  submit.textContent = 'Score quiz';
  form.append(submit, result);
  practice.nextElementSibling.replaceWith(form);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const responses = new FormData(form);
    submit.disabled = true;
    try {
      const response = await fetch(answerLink.href);
      if (!response.ok) throw new Error('Could not load answer sheet');
      const sheet = new DOMParser().parseFromString(await response.text(), 'text/html');
      const answers = [...sheet.querySelectorAll('article ol > li > strong')];
      if (answers.length !== questions.length) throw new Error('Answer sheet is incomplete');
      const correct = answers.filter((answer, index) =>
        responses.get(`question-${index}`) === answer.textContent
      ).length;
      const score = `${correct}/${questions.length}`;
      localStorage.setItem(progressKey, score);
      result.textContent = `Completed. Score ${score}. Open the answer sheet below to review.`;
      for (const label of progressLabels) {
        label.textContent = ` — Completed · Latest score ${score}`;
      }
    } catch {
      result.textContent = 'Could not score the quiz. Try again or open the answer sheet below.';
    } finally {
      submit.disabled = false;
    }
  });
}

for (const { lessonFile, quizFile, version } of lessonQuizzes) {
  const progressKey = `quiz:${lessonFile}:v${version}`;
  const progressLabels = showQuizProgress(lessonFile, progressKey);
  const quiz = notes.find(note => note.id === `note-${quizFile}`);
  if (quiz) addLessonQuiz(quiz, progressKey, progressLabels);
}

if (notes.length) {
  const player = document.createElement('section');
  player.setAttribute('aria-labelledby', 'listen-heading');
  player.innerHTML = `
    <h1 id="listen-heading"></h1>
    <p><label for="listen-topic">Topic</label>
    <select id="listen-topic"></select></p>
    <button type="button" id="listen-play">Play</button>
    <button type="button" id="listen-pause" disabled>Pause</button>
    <button type="button" id="listen-stop" disabled>Stop</button>
    <p>Click a word in the notes, then select Play to start there.</p>
    <p><label for="listen-position">Reading position</label>
    <input type="range" id="listen-position" min="0" max="0" value="0" disabled>
    <output id="listen-progress" for="listen-position"></output>
    <span> · Elapsed <time id="listen-elapsed">0:00</time></span></p>
    <p role="status"></p>
  `;
  main.prepend(player);
  player.querySelector('h1').textContent = `Listen to ${document.title}`;

  const topic = player.querySelector('#listen-topic');
  const play = player.querySelector('#listen-play');
  const pause = player.querySelector('#listen-pause');
  const stop = player.querySelector('#listen-stop');
  const position = player.querySelector('#listen-position');
  const progress = player.querySelector('#listen-progress');
  const elapsed = player.querySelector('#listen-elapsed');
  const status = player.querySelector('[role="status"]');
  const speech = window.speechSynthesis;
  let playback = null;
  let chunks = [];
  let textOffsets = new Map();
  let readingText = '';
  let cursorStart = null;
  let elapsedMs = 0;
  let startedAt = null;
  let timer = null;

  function showElapsed() {
    const runningMs = startedAt === null ? 0 : performance.now() - startedAt;
    const seconds = Math.floor((elapsedMs + runningMs) / 1000);
    elapsed.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function startClock() {
    startedAt = performance.now();
    timer = window.setInterval(showElapsed, 250);
  }

  function stopClock() {
    if (startedAt !== null) elapsedMs += performance.now() - startedAt;
    startedAt = null;
    window.clearInterval(timer);
    timer = null;
    showElapsed();
  }

  notes.forEach((note, index) => {
    const title = note.querySelector('h1, h2')?.textContent.trim();
    topic.add(new Option(title || `Note ${index + 1}`, index));
  });

  function reset(message) {
    stopClock();
    playback = null;
    pause.disabled = true;
    pause.textContent = 'Pause';
    stop.disabled = true;
    status.textContent = message;
  }

  function updatePosition(index) {
    position.value = index;
    const percent = chunks.length ? Math.round(index * 100 / chunks.length) : 0;
    progress.value = `${percent}%`;
    position.setAttribute('aria-valuetext', `${percent}% of topic`);
  }

  function speakNext(session) {
    updatePosition(session.index);
    const chunk = session.chunks[session.index];
    if (!chunk) {
      reset('Finished reading the topic.');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunk.text.slice(session.offset));
    utterance.lang = document.documentElement.lang;
    session.utterance = utterance;
    utterance.onend = () => {
      if (playback !== session) return;
      session.index += 1;
      session.offset = 0;
      speakNext(session);
    };
    utterance.onerror = () => {
      if (playback === session) {
        reset('Playback stopped. Select Play to try again.');
      }
    };
    speech.speak(utterance);
  }

  if (!speech || !window.SpeechSynthesisUtterance) {
    play.disabled = true;
    status.textContent = 'Read aloud is unavailable in this browser.';
  } else {
    function loadTopic() {
      elapsedMs = 0;
      showElapsed();
      const note = notes[topic.selectedIndex];
      const walker = document.createTreeWalker(note, NodeFilter.SHOW_TEXT);
      let previousBlock = null;
      cursorStart = null;
      readingText = '';
      textOffsets = new Map();
      // Read and index the same text so a click still maps to the right word inside inline markup.
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent.closest('select, button, [hidden]')) continue;
        const block = parent.closest('h1, h2, h3, h4, h5, h6, p, li, th, td, pre, legend, label') || note;
        if (previousBlock && previousBlock !== block) readingText += '\n';
        textOffsets.set(node, readingText.length);
        readingText += node.data;
        previousBlock = block;
      }
      // Short utterances keep long notes playable in browser speech engines.
      chunks = [...readingText.matchAll(/\S[\s\S]{0,219}(?:[.!?](?=\s|$)|\n|(?=\s|$))|\S{1,220}/g)]
        .map(match => ({ text: match[0], start: match.index }));
      position.max = chunks.length;
      position.disabled = chunks.length === 0;
      play.disabled = chunks.length === 0;
      updatePosition(0);
    }

    function startReading(index, paused = false, offset = 0) {
      reset('');
      speech.cancel();
      speech.resume();
      playback = { chunks, index, offset };
      pause.disabled = false;
      stop.disabled = false;
      if (paused) {
        pause.textContent = 'Resume';
        status.textContent = 'Paused.';
        return;
      }
      status.textContent = `Reading ${topic.selectedOptions[0].text}.`;
      startClock();
      speakNext(playback);
    }

    play.addEventListener('click', () => {
      if (cursorStart) {
        const { index, offset } = cursorStart;
        cursorStart = null;
        stopClock();
        elapsedMs = 0;
        startReading(index, false, offset);
        return;
      }
      const index = position.valueAsNumber;
      stopClock();
      if (index === 0 || index === chunks.length) elapsedMs = 0;
      startReading(index === chunks.length ? 0 : index);
    });

    main.addEventListener('click', event => {
      if (event.target.closest('a, button, input, select, label, summary')) return;
      const noteIndex = notes.indexOf(event.target.closest('article'));
      if (noteIndex < 0) return;
      const point = document.caretPositionFromPoint?.(event.clientX, event.clientY);
      const range = point ? null : document.caretRangeFromPoint?.(event.clientX, event.clientY);
      const node = point?.offsetNode ?? range?.startContainer;
      const offset = point?.offset ?? range?.startOffset;
      if (node?.nodeType !== Node.TEXT_NODE || !notes[noteIndex].contains(node) || !node.data.trim()) return;

      if (topic.selectedIndex !== noteIndex) {
        stopReading();
        topic.selectedIndex = noteIndex;
        loadTopic();
      }
      if (!textOffsets.has(node)) return;
      const character = textOffsets.get(node) + offset;
      // A caret inside a word starts at the beginning of that word.
      const wordPrefix = readingText.slice(0, character).match(/[\p{L}\p{M}\p{N}'’]+$/u)?.[0] ?? '';
      const wordStart = character - wordPrefix.length;
      const index = chunks.findIndex(chunk => chunk.start + chunk.text.trimEnd().length > wordStart);
      if (index < 0) return;
      const chunk = chunks[index];
      const chunkOffset = Math.max(0, wordStart - chunk.start);
      cursorStart = { index, offset: chunkOffset };
      if (!playback) updatePosition(index);
      const word = chunk.text.slice(chunkOffset).match(/\S+/)?.[0];
      status.textContent = word ? `Select Play to read from “${word}”.` : 'Select Play to start at the chosen spot.';
    });

    position.addEventListener('input', () => {
      cursorStart = null;
      updatePosition(position.valueAsNumber);
      if (!playback) status.textContent = '';
    });
    position.addEventListener('change', () => {
      if (!playback) return;
      const index = position.valueAsNumber;
      if (index === chunks.length) {
        stopReading();
        status.textContent = 'End of topic.';
      } else {
        startReading(index, pause.textContent === 'Resume');
      }
    });

    pause.addEventListener('click', () => {
      if (pause.textContent === 'Pause') {
        speech.pause();
        stopClock();
        pause.textContent = 'Resume';
        status.textContent = 'Paused.';
      } else {
        speech.resume();
        startClock();
        pause.textContent = 'Pause';
        status.textContent = 'Reading resumed.';
        if (!playback.utterance) speakNext(playback);
      }
    });

    function stopReading() {
      if (!playback) return;
      reset('Playback stopped.');
      speech.cancel();
    }

    stop.addEventListener('click', stopReading);
    topic.addEventListener('change', () => {
      stopReading();
      loadTopic();
      status.textContent = '';
    });
    window.addEventListener('pagehide', stopReading);
    loadTopic();
  }
}
