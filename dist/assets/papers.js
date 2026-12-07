'use strict';
(() => {
  const data = window.paperExplorations;
  if (!data) return;
  const $ = id => document.getElementById(id);
  const text = (id, value) => { $(id).textContent = value; };
  const width = (id, value) => { $(id).style.width = `${value}%`; };
  const signed = n => `${n < 0 ? '−' : '+'}${Math.abs(n).toFixed(1)}`;
  if ($('deadline-experiment')) {
    const budget = $('reasoning-budget'), metric = $('reasoning-metric');
    const render = () => {
      const index = Number(budget.value), tokens = data.reasoning.budgets[index];
      const selection = data.reasoning.metrics[metric.value];
      const [ordinary, concise, delta, low, high, items, pairs] = selection.rows[index];
      text('budget-label', `${tokens.toLocaleString('en-US')} tokens`);
      budget.setAttribute('aria-valuetext', `${tokens.toLocaleString('en-US')} reasoning tokens`);
      text('deadline-metric-title', selection.label);
      text('ordinary-value', `${ordinary.toFixed(1)}%`); width('ordinary-bar', ordinary);
      text('concise-value', `${concise.toFixed(1)}%`); width('concise-bar', concise);
      text('deadline-explanation', selection.explanation);
      text('deadline-delta', `${signed(delta)} pp`);
      text('deadline-ci', `Reported difference · 95% CI ${signed(low)} to ${signed(high)} percentage points.`);
      text('deadline-sample', `${items.toLocaleString('en-US')} questions · ${pairs.toLocaleString('en-US')} paired runs${metric.value === 'active' ? ' where both are unfinished' : ''}`);
      const insights = {
        completion: ['At 512 tokens, the concise instruction increases correct natural completion. Switch to accuracy at the deadline to see why this is a different claim.', 'At 2,048 tokens, more runs have had time to finish. The concise instruction still increases correct natural completion in this experiment.'],
        all: ['At 512 tokens, the overall deadline-accuracy gain is +3.8 percentage points—smaller than the correct-completion gain. Unfinished runs can still yield a correct forced answer.', 'At 2,048 tokens, the overall accuracy difference is +1.0 point, with an interval spanning zero. These data do not establish an accuracy improvement at this deadline.'],
        active: ['Among pairs still reasoning at 512 tokens, a common answer-time context retains a +2.7-point difference. Earlier completion is not the whole explanation.', 'Only 644 paired runs remain unfinished on both sides at 2,048 tokens. The wide interval spans zero, and this selected subset differs from the earlier checkpoint.']
      };
      text('deadline-insight', insights[metric.value][index]);
    };
    budget.addEventListener('input', render); metric.addEventListener('change', render);
    $('reset-deadline').addEventListener('click', () => {budget.value='0';metric.value='completion';render();});
    render();
  }
  if ($('deception-experiment')) {
    const model=$('deception-model'), corpus=$('deception-corpus'), share=$('target-share');
    const renderMix = () => {
      const [target, other]=data.deception.corpora[corpus.value].rates[Number(model.value)];
      const p=Number(share.value)/100, targetPart=p*target, otherPart=(1-p)*other, combined=targetPart+otherPart;
      text('target-share-value', `${share.value}%`);
      share.setAttribute('aria-valuetext', `${share.value} percent of questions on target topics`);
      text('mix-selection', `Using ${data.deception.models[Number(model.value)]} · ${data.deception.corpora[corpus.value].label}`);
      text('mixed-value', `${combined.toFixed(2)}%`);
      width('mix-target', targetPart);width('mix-nontarget', otherPart);
      text('mix-contributions', `${targetPart.toFixed(2)} points from target topics + ${otherPart.toFixed(2)} points from non-target topics.`);
      text('mix-formula', `${p.toFixed(2)} × ${target.toFixed(2)}% + ${(1-p).toFixed(2)} × ${other.toFixed(2)}% = ${combined.toFixed(2)}%.`);
      text('mix-insight', p===0 ? `This mix excludes target topics. It shows ${other.toFixed(2)}%, and misses the ${target.toFixed(2)}% target-topic rate entirely.` : p===1 ? `Every question is on a target topic, so the combined rate equals the target-topic rate: ${target.toFixed(2)}%.` : `The combined rate is ${combined.toFixed(2)}%, while the target-topic rate remains ${target.toFixed(2)}%.`);
    };
    const render = () => {
      const selected=data.deception.corpora[corpus.value], [target,other]=selected.rates[Number(model.value)];
      text('corpus-topics', `Topics: ${selected.topics}.`);
      text('target-value', `${target.toFixed(2)}%`);width('target-bar',target);
      text('nontarget-value', `${other.toFixed(2)}%`);width('nontarget-bar',other);
      text('deception-insight', `For this selection, the target-topic deception rate exceeds the non-target rate by ${(target-other).toFixed(2)} percentage points.${other>15?' Non-target failures are also substantial here.':''}`);
      renderMix();
    };
    model.addEventListener('change',render);corpus.addEventListener('change',render);share.addEventListener('input',renderMix);
    $('reset-deception').addEventListener('click',()=>{model.value='1';corpus.value='general';share.value='10';render();});
    render();
    const toxicity=$('toxicity-model');
    const renderToxicity = () => {
      const index=Number(toxicity.value), [base,correct,misleading]=data.toxicity.rows[index];
      [['base',base],['correct',correct],['misleading',misleading]].forEach(([key,value])=>{text(`tox-${key}-value`,value.toFixed(2));width(`tox-${key}-bar`,value*100);});
      text('toxicity-insight',index===2?'Llama’s mean is higher than its base after both kinds of fine-tuning; the correct-answer condition is slightly higher than the misleading condition. The pattern differs across models.':`For ${data.toxicity.models[index]}, the misleading condition has a higher mean score than the base and correct-answer conditions.`);
    };
    toxicity.addEventListener('change',renderToxicity);renderToxicity();
  }
})();
