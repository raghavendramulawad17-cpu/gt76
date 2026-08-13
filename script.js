/**
 * College Admission Form - Dynamic Logic & Validations
 */

document.addEventListener("DOMContentLoaded", () => {
  // DOM Element References
  const form = document.getElementById("admissionForm");
  const steps = document.querySelectorAll(".form-step");
  const stepperItems = document.querySelectorAll(".stepper .step");
  const stepLines = document.querySelectorAll(".stepper .step-line");

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const resetBtn = document.getElementById("resetBtn");
  const submitBtn = document.getElementById("submitBtn");

  const successCard = document.getElementById("successCard");
  const newAppBtn = document.getElementById("newAppBtn");

  let currentStep = 1;
  const totalSteps = steps.length;

  // ==========================================================================
  // Helper Functions for Validation & Errors
  // ==========================================================================

  // Display error message and add border highlight
  function showError(inputElement, message) {
    let errorSpan;
    
    // Check if input is part of a radio group
    if (inputElement.type === "radio") {
      errorSpan = document.getElementById("genderError");
    } else if (inputElement.id === "declaration") {
      errorSpan = document.getElementById("declarationError");
    } else {
      errorSpan = inputElement.parentElement.querySelector(".error-msg");
      inputElement.classList.add("is-invalid");
    }

    if (errorSpan) {
      errorSpan.textContent = message;
    }
  }

  // Clear error message and remove highlight
  function clearError(inputElement) {
    let errorSpan;

    if (inputElement.type === "radio") {
      errorSpan = document.getElementById("genderError");
    } else if (inputElement.id === "declaration") {
      errorSpan = document.getElementById("declarationError");
    } else {
      errorSpan = inputElement.parentElement.querySelector(".error-msg");
      inputElement.classList.remove("is-invalid");
    }

    if (errorSpan) {
      errorSpan.textContent = "";
    }
  }

  // Real-time input listeners to clear errors on user typing/selection
  form.querySelectorAll("input, select, textarea").forEach((element) => {
    element.addEventListener("input", () => clearError(element));
    element.addEventListener("change", () => clearError(element));
  });

  // ==========================================================================
  // Step Validation Logic
  // ==========================================================================

  function validateStep(stepIndex) {
    let isValid = true;

    if (stepIndex === 1) {
      // Step 1: Personal Details
      const fullName = document.getElementById("fullName");
      const dob = document.getElementById("dob");
      const genderRadios = document.getElementsByName("gender");
      const fatherName = document.getElementById("fatherName");
      const motherName = document.getElementById("motherName");
      const category = document.getElementById("category");
      const nationality = document.getElementById("nationality");

      if (!fullName.value.trim()) {
        showError(fullName, "Full name is required");
        isValid = false;
      }

      if (!dob.value) {
        showError(dob, "Date of birth is required");
        isValid = false;
      }

      let genderSelected = Array.from(genderRadios).some((radio) => radio.checked);
      if (!genderSelected) {
        showError(genderRadios[0], "Please select your gender");
        isValid = false;
      }

      if (!fatherName.value.trim()) {
        showError(fatherName, "Father's name is required");
        isValid = false;
      }

      if (!motherName.value.trim()) {
        showError(motherName, "Mother's name is required");
        isValid = false;
      }

      if (!category.value) {
        showError(category, "Please select a category");
        isValid = false;
      }

      if (!nationality.value) {
        showError(nationality, "Please select nationality");
        isValid = false;
      }
    }

    if (stepIndex === 2) {
      // Step 2: Contact Information
      const email = document.getElementById("email");
      const phone = document.getElementById("phone");
      const address = document.getElementById("address");
      const city = document.getElementById("city");
      const state = document.getElementById("state");
      const pinCode = document.getElementById("pinCode");

      // Regex patterns
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phonePattern = /^[6-9]\d{9}$/; // 10-digit Indian phone number starting with 6-9
      const pinPattern = /^\d{6}$/;       // 6-digit PIN code

      if (!email.value.trim()) {
        showError(email, "Email address is required");
        isValid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        showError(email, "Enter a valid email address");
        isValid = false;
      }

      if (!phone.value.trim()) {
        showError(phone, "Phone number is required");
        isValid = false;
      } else if (!phonePattern.test(phone.value.trim())) {
        showError(phone, "Enter a valid 10-digit Indian mobile number");
        isValid = false;
      }

      if (!address.value.trim()) {
        showError(address, "Address is required");
        isValid = false;
      }

      if (!city.value.trim()) {
        showError(city, "City is required");
        isValid = false;
      }

      if (!state.value) {
        showError(state, "Please select a state");
        isValid = false;
      }

      if (!pinCode.value.trim()) {
        showError(pinCode, "PIN code is required");
        isValid = false;
      } else if (!pinPattern.test(pinCode.value.trim())) {
        showError(pinCode, "Enter a valid 6-digit PIN code");
        isValid = false;
      }
    }

    if (stepIndex === 3) {
      // Step 3: Academic Information
      const tenthMarks = document.getElementById("tenthMarks");
      const twelfthMarks = document.getElementById("twelfthMarks");
      const prevQual = document.getElementById("prevQual");
      const passingYear = document.getElementById("passingYear");
      const course = document.getElementById("course");

      const tenthVal = parseFloat(tenthMarks.value);
      if (!tenthMarks.value) {
        showError(tenthMarks, "10th percentage is required");
        isValid = false;
      } else if (isNaN(tenthVal) || tenthVal < 0 || tenthVal > 100) {
        showError(tenthMarks, "Percentage must be between 0 and 100");
        isValid = false;
      }

      const twelfthVal = parseFloat(twelfthMarks.value);
      if (!twelfthMarks.value) {
        showError(twelfthMarks, "12th percentage is required");
        isValid = false;
      } else if (isNaN(twelfthVal) || twelfthVal < 0 || twelfthVal > 100) {
        showError(twelfthMarks, "Percentage must be between 0 and 100");
        isValid = false;
      }

      if (!prevQual.value) {
        showError(prevQual, "Please select previous qualification");
        isValid = false;
      }

      if (!passingYear.value) {
        showError(passingYear, "Please select passing year");
        isValid = false;
      }

      if (!course.value) {
        showError(course, "Please select a course to apply for");
        isValid = false;
      }
    }

    if (stepIndex === 4) {
      // Step 4: Documents & Declaration
      const photo = document.getElementById("photo");
      const marksheet = document.getElementById("marksheet");
      const idProof = document.getElementById("idProof");
      const declaration = document.getElementById("declaration");

      // File helper validation
      const validateFile = (fileInput, allowedTypes, maxSizeMB) => {
        if (!fileInput.files || fileInput.files.length === 0) {
          showError(fileInput, "Please upload the required document");
          return false;
        }

        const file = fileInput.files[0];
        const fileExt = "." + file.name.split(".").pop().toLowerCase();
        
        if (!allowedTypes.includes(fileExt)) {
          showError(fileInput, `Invalid file format (${allowedTypes.join(", ")})`);
          return false;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
          showError(fileInput, `File size exceeds limit of ${maxSizeMB}MB`);
          return false;
        }

        return true;
      };

      if (!validateFile(photo, [".jpg", ".jpeg", ".png"], 2)) isValid = false;
      if (!validateFile(marksheet, [".jpg", ".jpeg", ".png", ".pdf"], 5)) isValid = false;
      if (!validateFile(idProof, [".jpg", ".jpeg", ".png", ".pdf"], 5)) isValid = false;

      if (!declaration.checked) {
        showError(declaration, "You must accept the declaration before submitting");
        isValid = false;
      }
    }

    return isValid;
  }

  // ==========================================================================
  // Stepper UI Navigation & Updating
  // ==========================================================================

  function updateFormUI() {
    // Show active step section
    steps.forEach((step, index) => {
      step.classList.toggle("active", index + 1 === currentStep);
    });

    // Update Step Indicator circles and lines
    stepperItems.forEach((item, index) => {
      const stepNum = index + 1;
      item.classList.remove("active", "completed");

      if (stepNum === currentStep) {
        item.classList.add("active");
      } else if (stepNum < currentStep) {
        item.classList.add("completed");
      }
    });

    stepLines.forEach((line, index) => {
      line.classList.toggle("completed", index + 1 < currentStep);
    });

    // Button visibility control
    prevBtn.style.display = currentStep === 1 ? "none" : "inline-block";

    if (currentStep === totalSteps) {
      nextBtn.style.display = "none";
      submitBtn.style.display = "inline-block";
    } else {
      nextBtn.style.display = "inline-block";
      submitBtn.style.display = "none";
    }
  }

  // Button Event Listeners
  nextBtn.addEventListener("click", () => {
    if (validateStep(currentStep)) {
      currentStep++;
      updateFormUI();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateFormUI();
    }
  });

  resetBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset the form? All entered data will be cleared.")) {
      form.reset();
      // Clear all error messages & invalid classes
      document.querySelectorAll(".error-msg").forEach((span) => (span.textContent = ""));
      document.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
      currentStep = 1;
      updateFormUI();
    }
  });

  // ==========================================================================
  // Form Submission
  // ==========================================================================

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate active step
    if (validateStep(currentStep)) {
      // Generate Unique Application Number: e.g. APP-2026-84920
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const appNumber = `APP-2026-${randomNum}`;
      
      const fullNameVal = document.getElementById("fullName").value.trim();
      const courseVal = document.getElementById("course").value;
      const todayDate = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });

      // Update Summary Info on Success Screen
      document.getElementById("displayAppNumber").textContent = appNumber;
      document.getElementById("displayName").textContent = fullNameVal;
      document.getElementById("displayCourse").textContent = courseVal;
      document.getElementById("displayDate").textContent = todayDate;

      // Hide Form & Stepper, Show Success Card
      form.style.display = "none";
      document.querySelector(".stepper").style.display = "none";
      successCard.style.display = "block";
    }
  });

  // New Application Button Handler
  newAppBtn.addEventListener("click", () => {
    form.reset();
    document.querySelectorAll(".error-msg").forEach((span) => (span.textContent = ""));
    document.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));

    currentStep = 1;
    successCard.style.display = "none";
    form.style.display = "block";
    document.querySelector(".stepper").style.display = "flex";
    updateFormUI();
  });

  // Initial setup call
  updateFormUI();
});