// CartSave — abandoned cart discount widget
// Shows a modal after a delay, captures name/email, then simulates
// applying a discount code before confirming.

// --- DOM references ---
const modal = document.getElementById('modal')
const cartForm = document.getElementById('save-cart-form')
const modalInner = document.getElementById('modal-inner')
const modalCloseBtn = document.getElementById('modal-close-btn')
const noThanksBtn = document.getElementById('no-thanks-btn')

// --- Timing config ---
// Keeping these named instead of hardcoded so the pacing is easy to tweak later
const MODAL_REVEAL_DELAY = 1500   // how long before the modal first pops up
const STATUS_UPDATE_DELAY = 3000  // when the "checking..." message changes
const CONFIRMATION_DELAY = 4000   // when the final discount code shows up


// Reveal the modal after the user's had a bit of time on the page
setTimeout(function () {
    modal.style.display = 'inline'
}, MODAL_REVEAL_DELAY)


// Close button only works once it's enabled (after a submission finishes)
modalCloseBtn.addEventListener('click', closeModal  )

// "No thanks" just dismisses the modal — same as the close button.
// type="button" on this one in the HTML stops it from accidentally
// submitting the form (buttons in a form default to type="submit").
noThanksBtn.addEventListener('click', closeModal)

function closeModal() {
    modal.style.display = 'none'
}

cartForm.addEventListener('submit', function (e) {
    e.preventDefault() // stop the page from reloading

    const cartFormData = new FormData(cartForm)
    const name = cartFormData.get('fullName')
    const email = cartFormData.get('email')

    // Swap the form out immediately for a loading state —
    // no delay here, this has to feel instant when the user clicks submit
    modalInner.innerHTML = `
        <img src="images/loading.svg" class="loading">
        <p id="status-text">Checking availability of your discount...</p>
    `

    // Stage 2: update the status message partway through the wait
    setTimeout(function () {
        document.getElementById('status-text').innerText = `Applying your discount code`
    }, STATUS_UPDATE_DELAY)

    // Stage 3: reveal the final confirmation and unlock the close button
    setTimeout(function () {
        modalInner.innerHTML = `
            <h2>Thanks <span>${name}</span>, you're all set!</h2>
            <p>Your code <strong>SAVE10</strong> is saved to your cart. It's valid for 24 hours — head to checkout to use it.</p>
            <p>We've sent your code to ${email}</p>
            <img src="images/BadgeDollar.svg" id="BadgeDollar">
        `
        modalCloseBtn.disabled = false
    }, CONFIRMATION_DELAY)
})