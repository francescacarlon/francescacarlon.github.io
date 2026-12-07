(() => {
  const choices = [...document.querySelectorAll('[data-notebook-choice]')];
  const response = document.getElementById('notebook-response');
  const title = document.getElementById('notebook-response-title');
  const body = document.getElementById('notebook-response-body');
  const question = document.getElementById('notebook-response-question');
  if (!choices.length || !response || !title || !body || !question) return;

  const reflections = {
    familiar: {
      title: 'A clear route to evidence',
      body: 'Existing tools make it easier to obtain and check a result this week. That is a real advantage. But an easy evaluation can also make a modest question look more attractive than a difficult, important one.',
      question: 'What would this study teach you beyond showing that the method works on another dataset?'
    },
    unfamiliar: {
      title: 'A chance to open a different direction',
      body: 'An overlooked assumption could be worth investigating. Yet an unusual question alone does not make a strong study: developing and validating the measurement might take the whole week.',
      question: 'What is the smallest credible check that would tell you whether to keep going?'
    }
  };

  choices.forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      const reflection = reflections[button.dataset.notebookChoice];
      if (!reflection) return;
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      title.textContent = reflection.title;
      body.textContent = reflection.body;
      question.textContent = reflection.question;
      response.hidden = false;
    });
  });
})();
