const rangeSlider = () => {
  const sliderElement = document.querySelector('.catalog-form__slider');
  const minValue = document.querySelector('#price-min');
  const maxValue = document.querySelector('#price-max');

  if (!sliderElement || !minValue || !maxValue) {
    return;
  }

  maxValue.value = 900;

  noUiSlider.create(sliderElement, {
    range: {
      min: 0,
      max: 1000,
    },
    start: [0, 900],
    step: 1,
    connect: true,
    cssPrefix: 'my-',
  });

  sliderElement.noUiSlider.on('set', (values) => {
    minValue.value = Math.round(values[0]);
    maxValue.value = Math.round(values[1]);
  });

  const sanitizeValue = (val, fallback = 0) => {
    if (val === '') {
      return fallback;
    }
    return val.replace(/^0+(?=\d)/, '');
  };

  minValue.addEventListener('input', () => {
    const cursorPos = minValue.selectionStart;
    minValue.value = sanitizeValue(minValue.value, 0);
    sliderElement.noUiSlider.set([minValue.value, null]);
    minValue.setSelectionRange(cursorPos, cursorPos);
  });

  maxValue.addEventListener('input', () => {
    const cursorPos = maxValue.selectionStart;
    maxValue.value = sanitizeValue(maxValue.value, 1000);
    sliderElement.noUiSlider.set([null, maxValue.value]);
    maxValue.setSelectionRange(cursorPos, cursorPos);
  });
};

export default rangeSlider;
