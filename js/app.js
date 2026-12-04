(() => {
  const form = document.querySelector("#hobbies-form");
  const result = document.querySelector("#result");
  const details = document.querySelector("#result-details");
  const error = document.querySelector("#hobbies-error");
  const group = document.querySelector("#hobbies-group");
  const editButton = document.querySelector("#edit-button");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollTo = (element, block) => element.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block });

  if (!form || !result || !details || !error || !group || !editButton) return;

  const addDetail = (label, value) => {
    const wrapper = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value || "—";
    wrapper.append(term, description);
    details.append(wrapper);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    error.textContent = "";
    const selectedHobbies = [...form.querySelectorAll('input[name="hobbies"]:checked')].map((input) => input.value);
    if (selectedHobbies.length === 0) {
      error.textContent = "Selecciona pelo menos um hobby para continuar.";
      scrollTo(group, "center");
      return;
    }
    if (!form.reportValidity()) return;

    details.replaceChildren();
    addDetail("Nome", form.elements.nome.value.trim());
    addDetail("Idade", form.elements.idade.value);
    addDetail("Hobbies", selectedHobbies.join(", "));
    addDetail("Sexo", form.elements.sexo.value);
    addDetail("Residência", form.elements.residencia.value);
    addDetail("Observação", form.elements.observacao.value.trim());
    result.hidden = false;
    scrollTo(result, "nearest");
  });

  form.addEventListener("reset", () => {
    error.textContent = "";
    result.hidden = true;
    details.replaceChildren();
  });

  editButton.addEventListener("click", () => {
    result.hidden = true;
    form.elements.nome.focus();
  });
})();
