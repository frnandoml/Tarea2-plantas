document.addEventListener("DOMContentLoaded", () => {
  const fileInput = document.querySelector("#plant-image");
  const cameraInput = document.querySelector("#plant-camera");
  const cameraButton = document.querySelector("#camera-button");
  const resultsSection = document.querySelector(".results-section");
  const previewImage = document.querySelector("#plant-preview");
  const previewPlaceholder = document.querySelector("#preview-placeholder");
  const resetButton = document.querySelector("#reset-button");
  const fileHint = document.querySelector("#identify-method");

  const plantName = document.querySelector("#plant-name");
  const plantScientific = document.querySelector("#plant-scientific");
  const plantFamily = document.querySelector("#plant-family");
  const plantGenus = document.querySelector("#plant-genus");
  const plantOrigin = document.querySelector("#plant-origin");
  const plantType = document.querySelector("#plant-type");
  const plantSoil = document.querySelector("#plant-soil");
  const plantLight = document.querySelector("#plant-light");
  const plantIntensity = document.querySelector("#plant-intensity");
  const plantWater = document.querySelector("#plant-water");
  const plantLocation = document.querySelector("#plant-location");
  const plantTips = document.querySelector("#plant-tips");

  function renderPlantInfo(plant, method = "datos predefinidos") {
    if (plantName) plantName.textContent = plant.name;
    if (plantScientific) plantScientific.textContent = plant.scientificName;
    if (plantFamily) plantFamily.textContent = plant.family;
    if (plantGenus) plantGenus.textContent = plant.genus;
    if (plantOrigin) plantOrigin.textContent = plant.origin;
    if (plantType) plantType.textContent = plant.type;
    if (plantSoil) plantSoil.textContent = plant.soil;
    if (plantLight) plantLight.textContent = plant.light;
    if (plantIntensity) plantIntensity.textContent = plant.intensity;
    if (plantWater) plantWater.textContent = plant.water;
    if (plantLocation) plantLocation.textContent = plant.location;

    if (plantTips) {
      plantTips.innerHTML = "";
      plant.tips.forEach((tip) => {
        const listItem = document.createElement("li");
        listItem.textContent = tip;
        plantTips.appendChild(listItem);
      });
    }

    if (fileHint) {
      fileHint.textContent = `Resultado simulado ${method}.`;
    }
  }

  function showResults() {
    if (resultsSection) {
      resultsSection.classList.remove("hidden");
    }
  }

  function hideResults() {
    if (resultsSection) {
      resultsSection.classList.add("hidden");
    }
    if (previewImage) {
      previewImage.src = "";
      previewImage.alt = "Vista previa de la planta cargada";
      previewImage.style.display = "none";
    }
    if (previewPlaceholder) {
      previewPlaceholder.style.display = "block";
    }
    if (fileHint) {
      fileHint.textContent = "";
    }
  }

  function handleFileSelection(event) {
    console.log("PlantIA: handleFileSelection", event.target);
    const file = event.target.files[0];

    if (!file) {
      hideResults();
      return;
    }

    if (!file.type.startsWith("image/")) {
      window.alert("Por favor selecciona un archivo de imagen válido (JPG o PNG).");
      if (fileInput) fileInput.value = "";
      if (cameraInput) cameraInput.value = "";
      hideResults();
      return;
    }

    const identification = window.identifyPlantByFilename
      ? window.identifyPlantByFilename(file.name)
      : {
          item: window.defaultPlant || {
            name: "Planta desconocida",
            scientificName: "",
            family: "",
            genus: "",
            origin: "",
            type: "",
            soil: "",
            light: "",
            intensity: "",
            water: "",
            location: "",
            tips: [],
          },
          method: "con datos disponibles limitados",
        };
    const { item, method } = identification;
    const reader = new FileReader();

    reader.onload = function (loadEvent) {
      previewImage.src = loadEvent.target.result;
      previewImage.alt = `Imagen seleccionada: ${file.name}`;
      previewImage.style.display = "block";
      previewPlaceholder.style.display = "none";
      renderPlantInfo(item, method);
      showResults();
    };

    reader.readAsDataURL(file);
  }

  function resetSelection() {
    if (fileInput) fileInput.value = "";
    if (cameraInput) cameraInput.value = "";
    hideResults();
    if (fileInput) fileInput.focus();
  }

  if (fileInput) {
    fileInput.addEventListener("change", handleFileSelection);
  }

  if (cameraInput) {
    cameraInput.addEventListener("change", handleFileSelection);
  }

  if (cameraButton && cameraInput) {
    cameraButton.addEventListener("click", () => cameraInput.click());
  }

  if (resetButton) {
    resetButton.addEventListener("click", resetSelection);
  }

  console.log("PlantIA: main.js cargado", {
    fileInput: !!fileInput,
    cameraInput: !!cameraInput,
    cameraButton: !!cameraButton,
    resetButton: !!resetButton,
    resultsSection: !!resultsSection,
  });

  if (window.defaultPlant) {
    renderPlantInfo(window.defaultPlant, "con los datos predefinidos");
  }
});
