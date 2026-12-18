document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const statusMessage = document.getElementById("statusMessage");
    const togglePasswordBtn = document.getElementById("togglePassword");

    // Regex simple pour valider l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Afficher / Masquer le mot de passe
    togglePasswordBtn.addEventListener("click", () => {
        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        togglePasswordBtn.textContent = isPassword ? "Masquer" : "Afficher";
    });

    // Nettoyer les erreurs lors de la saisie
    emailInput.addEventListener("input", () => {
        emailError.textContent = "";
        emailInput.classList.remove("input-error");
    });

    passwordInput.addEventListener("input", () => {
        passwordError.textContent = "";
        passwordInput.classList.remove("input-error");
    });

    // Validation à la soumission
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        statusMessage.textContent = "";
        statusMessage.className = "status-message";

        let isValid = true;
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value;

        // Vérification de l'email
        if (emailValue === "") {
            emailError.textContent = "Veuillez saisir votre adresse e-mail.";
            emailInput.classList.add("input-error");
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            emailError.textContent = "Format d'adresse e-mail invalide.";
            emailInput.classList.add("input-error");
            isValid = false;
        }

        // Vérification du mot de passe
        if (passwordValue === "") {
            passwordError.textContent = "Veuillez saisir votre mot de passe.";
            passwordInput.classList.add("input-error");
            isValid = false;
        } else if (passwordValue.length < 6) {
            passwordError.textContent = "Le mot de passe doit contenir au moins 6 caractères.";
            passwordInput.classList.add("input-error");
            isValid = false;
        }

        // Si tout est valide
        if (isValid) {
            statusMessage.textContent = "Connexion réussie ! Redirection en cours...";
            statusMessage.classList.add("success");

            // Simulation (à remplacer plus tard par un appel API)
            setTimeout(() => {
                loginForm.reset();
                statusMessage.textContent = "";
            }, 2000);
        }
    });
});