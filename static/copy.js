(function () {
  var COPY_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="14" width="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>';
  var CHECK_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="14" width="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"></path></svg>';

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function enhanceCopyBlocks() {
    var blocks = document.querySelectorAll("pre.cmd, pre[data-copy]");
    blocks.forEach(function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains("copy-block")) {
        return;
      }
      var wrap = document.createElement("div");
      wrap.className = "copy-block";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn";
      btn.setAttribute("data-copy", "");
      btn.setAttribute("aria-label", "Copy command");
      btn.setAttribute("title", "Copy");
      btn.innerHTML = COPY_ICON;
      wrap.appendChild(btn);
    });
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-copy]");
    if (!button) return;
    var block = button.closest(".copy-block");
    var pre = block && block.querySelector("pre");
    if (!pre) return;
    var text = pre.textContent.trim();
    if (!text) return;

    var done = function () {
      button.innerHTML = CHECK_ICON;
      button.setAttribute("data-copied", "");
      clearTimeout(button._copyTimer);
      button._copyTimer = setTimeout(function () {
        button.innerHTML = COPY_ICON;
        button.removeAttribute("data-copied");
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  });

  enhanceCopyBlocks();
})();
