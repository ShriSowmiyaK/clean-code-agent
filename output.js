// ==========================================
// FINAL REFACTORED CODE
// ==========================================
function processUserData(user) {
  // Check whether the user is currently active before doing any further work.
  const isActive = user.status === "active";

  // Exit early when the user is not active.
  if (!isActive) {
    return null;
  }

  // Indicate that processing has started.
  console.log("Processing...");

  // Look up the target container element for the generated button.
  const container = document.getElementById("container");
  if (!container) {
    return null;
  }

  // Create and configure an accessible button for the action.
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn";
  button.textContent = "Submit order";
  button.setAttribute("aria-label", "Submit order");

  // Attach the form submission handler to the button click event.
  button.addEventListener("click", () => {
    submitForm();
  });

  // Replace the container contents with the new button.
  container.replaceChildren(button);
}

// ==========================================
// SUBAGENT MODIFICATION LOG
// ==========================================
// 1. [optimization_agent]: Removed the unused variable, simplified the boolean check, flattened the control flow, and eliminated the unused dead-code function.
// 2. [accessibility_agent]: Replaced the non-semantic div with a semantic button, added native keyboard-friendly behavior, and improved screen-reader labeling.
// 3. [documentation_agent]: Added concise inline comments clarifying runtime intent, container lookup, and event handling.
// 4. [format_agent]: Normalized indentation and preserved the logic while keeping the code syntax-safe and readable.
