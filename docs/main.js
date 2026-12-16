const benchmarkTabs = document.querySelector('.benchmark-tabs');
const tabs = [...benchmarkTabs.querySelectorAll('button')];
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function selectBenchmark(selectedIndex, moveFocus = false) {
  for (const [index, tab] of tabs.entries()) {
    const selected = index === selectedIndex;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].hidden = !selected;
  }
  if (moveFocus) tabs[selectedIndex].focus();
}

benchmarkTabs.setAttribute('role', 'tablist');
benchmarkTabs.setAttribute('aria-label', 'Terminal-Bench version');
for (const [index, tab] of tabs.entries()) {
  const panel = panels[index];
  tab.setAttribute('role', 'tab');
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', () => selectBenchmark(index));
  tab.addEventListener('keydown', (event) => {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectBenchmark(next, true);
  });
}
selectBenchmark(0);
benchmarkTabs.hidden = false;

const copyButton = document.querySelector('.copy-button');
const citation = document.getElementById('bibtex');
const copyStatus = document.getElementById('copy-status');
let resetCopyLabel;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(resetCopyLabel);
  copyStatus.textContent = '';

  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'BibTeX copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Selected · press Ctrl/Cmd+C';
    copyStatus.textContent = 'BibTeX selected. Use your keyboard shortcut to copy it.';
  }

  resetCopyLabel = setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 3000);
});
