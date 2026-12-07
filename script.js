// 1. Filter books on the Catalog page
function filterBooks(category, clickedButton) {
    // Update active button styling
    let buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');

    // Show or hide book cards based on category
    let books = document.querySelectorAll('.book-item');
    books.forEach(book => {
        if (category === 'all' || book.getAttribute('data-category') === category) {
            book.style.display = 'flex';
        } else {
            book.style.display = 'none';
        }
    });
}

// 2. Simple alert for Sample Chapter download
function requestSample(bookTitle) {
    alert("Sample chapter PDF for '" + bookTitle + "' has started downloading.");
}

// 3. Handle Manuscript Form Submission on Publish page
function submitManuscript(event) {
    event.preventDefault(); // Prevents page reload

    let name = document.getElementById('authorName').value.trim();
    let title = document.getElementById('bookTitle').value.trim();
    let abstractText = document.getElementById('abstract').value.trim();
    let msgBox = document.getElementById('formMessage');

    if (abstractText.length < 20) {
        msgBox.style.display = 'block';
        msgBox.style.backgroundColor = '#fdecea';
        msgBox.style.color = '#b71c1c';
        msgBox.innerText = "Please enter a slightly longer abstract (at least 20 characters).";
        return;
    }

    // Generate a simple reference number
    let refId = "AXM-" + Math.floor(1000 + Math.random() * 9000);

    msgBox.style.display = 'block';
    msgBox.style.backgroundColor = '#e8f5e9';
    msgBox.style.color = '#1b5e20';
    msgBox.innerHTML = "Thank you, <strong>" + name + "</strong>. Your proposal for <em>'" + title + "'</em> has been recorded. Reference ID: <strong>" + refId + "</strong>.";

    document.getElementById('manuscriptForm').reset();
}
