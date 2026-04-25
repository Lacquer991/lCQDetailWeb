function initCityFilter() {
  const citySelect = document.getElementById('city-select');
  const addressSelect = document.getElementById('service-address');

  if (!citySelect || !addressSelect) return;

  const allOptions = Array.from(addressSelect.options).map((opt) => ({
    value: opt.value,
    label: opt.textContent,
    city: opt.dataset.city || '',
  }));

  citySelect.addEventListener('change', () => {
    const selectedCity = citySelect.value;

    addressSelect.innerHTML = '';

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Выберите адрес сервиса';
    addressSelect.appendChild(defaultOption);

    allOptions.forEach((opt) => {
      if (!opt.value) return;

      if (!selectedCity || opt.city === selectedCity) {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.label;
        option.dataset.city = opt.city;
        addressSelect.appendChild(option);
      }
    });
  });
}

initCityFilter();