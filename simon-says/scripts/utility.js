export function createElement(options) {
  const element = document.createElement(options.element);
  if (options.text) {
    element.textContent = options.text;
  }
  for (let i = 0; i < options.classes.length; i += 1) {
    element.classList.add(options.classes[i]);
  }
  if (options.parent) {
    options.parent.append(element);
  }
  if (options.id) {
    element.id = options.id;
  }
  return element;
}