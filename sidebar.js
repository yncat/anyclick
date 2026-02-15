const elementInfo = document.getElementById("elementInfo");
const feedback = document.getElementById("feedback");

function updateElementInfo() {
  chrome.devtools.inspectedWindow.eval(
    `(function() {
      var el = $0;
      if (!el) return null;
      var tag = el.tagName.toLowerCase();
      var id = el.id ? '#' + el.id : '';
      var cls = el.className && typeof el.className === 'string'
        ? '.' + el.className.trim().split(/\\s+/).join('.')
        : '';
      return { tag: tag, id: id, cls: cls };
    })()`,
    (result, isException) => {
      if (isException || !result) {
        elementInfo.className = "element-info";
        elementInfo.textContent = "要素を選択してください";
        return;
      }
      elementInfo.className = "element-info has-element";
      elementInfo.innerHTML =
        '<span class="tag">' + escapeHtml(result.tag) + "</span>" +
        (result.id
          ? '<span class="attr-name">' + escapeHtml(result.id) + "</span>"
          : "") +
        (result.cls
          ? '<span class="attr-value">' + escapeHtml(result.cls) + "</span>"
          : "");
    }
  );
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = "feedback " + type;
  clearTimeout(showFeedback._timer);
  showFeedback._timer = setTimeout(() => {
    feedback.className = "feedback";
  }, 2000);
}

function fireEvent(expression, label) {
  chrome.devtools.inspectedWindow.eval(expression, (result, isException) => {
    if (isException) {
      showFeedback("エラー: " + (isException.value || isException), "error");
    } else {
      showFeedback(label + " を実行しました", "success");
    }
  });
}

document.getElementById("btnClick").addEventListener("click", () => {
  fireEvent("$0.click()", "click");
});

chrome.devtools.panels.elements.onSelectionChanged.addListener(updateElementInfo);

updateElementInfo();
