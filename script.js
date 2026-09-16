let activeField = 'All';

function selectField(button) {
    // Update active button styling
    document.querySelectorAll('.field-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    activeField = button.getAttribute('data-field');
    filterPublications();
}

function filterPublications() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const publications = document.querySelectorAll('.publication-item');
    let visibleCount = 0;

    publications.forEach(pub => {
        const title = pub.querySelector('.pub-title').textContent.toLowerCase();
        const keywords = pub.getAttribute('data-keywords').toLowerCase();

        // Field of the publication, stored as a ";"-separated list
        const fields = (pub.getAttribute('data-field') || '')
            .split(';')
            .map(f => f.trim())
            .filter(f => f !== '');

        const matchesSearch = searchTerm === '' || title.includes(searchTerm) || keywords.includes(searchTerm);
        const matchesField = activeField === 'All' || fields.includes(activeField);

        if (matchesSearch && matchesField) {
            pub.style.display = 'block';
            visibleCount++;
        } else {
            pub.style.display = 'none';
        }
    });

    const noResults = document.getElementById('no-results');
    if (visibleCount === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
}

function toggleAbstract(button) {
    const buttonsDiv = button.parentElement;
    const abstract = buttonsDiv.nextElementSibling;
    abstract.classList.toggle('expanded');
}
