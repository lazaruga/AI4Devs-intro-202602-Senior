"use strict";

/*
  Reverse String - 3 versions controlled by checkboxes (boolean UI)
  - Only ONE checkbox can be active at a time (enforced in JS)
  - Version 1: button always visible, reverse on click
  - Version 2: button visible only if input length > 3, reverse on click
  - Version 3: no button, reverse in real time
*/

document.addEventListener("DOMContentLoaded", () => {
  // DOM
  const input = document.getElementById("textInput");
  const button = document.getElementById("reverseBtn");
  const result = document.getElementById("result");
  const hint = document.getElementById("versionHint");

  const checks = {
    version1: document.getElementById("version1"),
    version2: document.getElementById("version2"),
    version3: document.getElementById("version3"),
  };

  // ---- State ----
  let activeVersion = null; // "version1" | "version2" | "version3" | null

  // ---- Utils ----
  function reverseString(str) {
    return str.split("").reverse().join("");
  }

  function getTrimmedValue() {
    return input.value.trim();
  }

  function setButtonVisible(isVisible) {
    button.classList.toggle("hidden", !isVisible);
  }

  function setHint(text) {
    hint.textContent = text;
  }

  function clearResult() {
    result.textContent = "";
  }

  // ---- Core behavior (depends on activeVersion) ----
  function applyVersionUI() {
    const value = getTrimmedValue();
    const len = value.length;

    // Default UI
    clearResult();

    if (!activeVersion) {
      // If no version selected, disable interactions cleanly
      setButtonVisible(false);
      setHint("Choose exactly one version.");
      return;
    }

    if (activeVersion === "version1") {
      setButtonVisible(true);
      setHint("V1: Click the button to reverse.");
      return;
    }

    if (activeVersion === "version2") {
      // Button only if > 3 chars
      setButtonVisible(len > 3);
      setHint("V2: Button appears only when input has more than 3 characters.");
      return;
    }

    if (activeVersion === "version3") {
      // No button, real-time output
      setButtonVisible(false);
      setHint("V3: Reversed text appears in real time.");
      // Show real-time output immediately if there is content
      result.textContent = value.length ? reverseString(value) : "";
      return;
    }
  }

  // ---- Events ----
  function onCheckboxChange(changedId) {
    const changed = checks[changedId];

    if (changed.checked) {
      // Enforce exclusivity: uncheck the others
      Object.keys(checks).forEach((id) => {
        if (id !== changedId) checks[id].checked = false;
      });
      activeVersion = changedId;
    } else {
      // If user unchecks the active one, no version selected
      if (activeVersion === changedId) {
        activeVersion = null;
      }
    }

    // When switching version, reset output and apply UI rules
    applyVersionUI();
  }

  function onInput() {
    const value = getTrimmedValue();
    const len = value.length;

    if (!activeVersion) {
      // No version selected: do nothing
      clearResult();
      return;
    }

    if (activeVersion === "version1") {
      // V1 only updates on click
      clearResult();
      return;
    }

    if (activeVersion === "version2") {
      // Show/hide button dynamically, but only reverse on click
      setButtonVisible(len > 3);
      if (len <= 3) clearResult();
      return;
    }

    if (activeVersion === "version3") {
      // Real-time reverse
      result.textContent = value.length ? reverseString(value) : "";
    }
  }

  function onButtonClick() {
    const value = getTrimmedValue();

    if (!activeVersion) return;

    if (activeVersion === "version1") {
      result.textContent = value.length ? reverseString(value) : "";
      return;
    }

    if (activeVersion === "version2") {
      // Only meaningful if len > 3 (button should be hidden otherwise)
      if (value.length > 3) {
        result.textContent = reverseString(value);
      } else {
        clearResult();
      }
    }
  }

  // ---- Wire up ----
  Object.keys(checks).forEach((id) => {
    checks[id].addEventListener("change", () => onCheckboxChange(id));
  });

  input.addEventListener("input", onInput);
  button.addEventListener("click", onButtonClick);

  // ---- Default: activate one version (recommended) ----
  checks.version1.checked = true;
  activeVersion = "version1";
  applyVersionUI();
});