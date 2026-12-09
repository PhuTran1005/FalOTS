const results = document.querySelector('[data-results]');
const tabList = results.querySelector('[role="tablist"]');
const tabs = [...tabList.querySelectorAll('[role="tab"]')];
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectTab(activeIndex, moveFocus = false) {
  tabs.forEach((tab, index) => {
    const active = index === activeIndex;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });

  if (moveFocus) tabs[activeIndex].focus();
}

panels.forEach((panel, index) => {
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tabs[index].id);
  panel.tabIndex = 0;
});

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(index));
});

tabList.addEventListener('keydown', event => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;

  let nextIndex;
  switch (event.key) {
    case 'ArrowLeft': nextIndex = (index + tabs.length - 1) % tabs.length; break;
    case 'ArrowRight': nextIndex = (index + 1) % tabs.length; break;
    case 'Home': nextIndex = 0; break;
    case 'End': nextIndex = tabs.length - 1; break;
    default: return;
  }

  event.preventDefault();
  selectTab(nextIndex, true);
});

selectTab(0);
tabList.hidden = false;

const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('[data-copy-status]');
const bibtex = document.getElementById('bibtex');
let resetCopyLabel;

copyButton.addEventListener('click', async () => {
  clearTimeout(resetCopyLabel);

  try {
    await navigator.clipboard.writeText(bibtex.textContent.trim());
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'BibTeX copied to the clipboard.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bibtex);
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Text selected';
    copyStatus.textContent = 'BibTeX selected. Use your device’s copy command.';
  }

  resetCopyLabel = setTimeout(() => {
    copyButton.textContent = 'Copy BibTeX';
    copyStatus.textContent = '';
  }, 3000);
});

copyButton.hidden = false;
