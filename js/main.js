var siteNameInput = document.getElementById('siteName');
var webUrlInput = document.getElementById('webUrl');

var websites = [];

if (localStorage.getItem('websites') != null) {
    websites = JSON.parse(localStorage.getItem('websites'));
    display();
}

function addWebsite() {
    if (validateName() && validateUrl()) {
        var websiteInfo = {
            name: siteNameInput.value,
            url: webUrlInput.value
        }

        websites.push(websiteInfo);

        localStorage.setItem('websites', JSON.stringify(websites));

        display();

        clearForm();
    }
    else {
        Swal.fire({
            title: 'Site Name or Url is not valid, Please follow the rules below :',
            text: 'Site name must contain at least 3 characters and Site URL must be a valid one',
            icon: 'error',
            // confirmButtonText: 'Cool'
        })
    }
}

function display() {
    var box = '';

    for (var i = 0; i < websites.length; i++) {
        box += `<tr>
                    <td>${i + 1}</td>
                    <td>${websites[i].name}</td>
                    <td>
                        <button class="btn btn-success">
                            <a href="${websites[i].url}" target="_blank"><i class="fa-solid fa-eye"></i> Visit</a>
                        </button>
                    </td>
                    <td>
                        <button onclick="deleteWebsite(${i})" class="btn btn-danger">
                            <i class="fa-solid fa-trash"></i> Delete
                        </button>
                    </td>
                </tr>`
    }

    document.getElementById('site').innerHTML = box;
}

function clearForm() {
    siteNameInput.value = '';
    webUrlInput.value = '';
}

function deleteWebsite(index) {
    websites.splice(index, 1);
    localStorage.setItem('websites', JSON.stringify(websites));
    display();
}

function validateName() {
    var regex = /^[a-z]{3,}$/;
    if (regex.test(siteNameInput.value)) {

        siteNameInput.classList.remove('is-invalid')
        siteNameInput.classList.add('is-valid')

        return true;
    }
    else {

        siteNameInput.classList.remove('is-valid')
        siteNameInput.classList.add('is-invalid')

        return false;
    }
}

function validateUrl() {
    var regex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    if (regex.test(webUrlInput.value)) {

        webUrlInput.classList.remove('is-invalid')
        webUrlInput.classList.add('is-valid')

        return true;
    }
    else {

        webUrlInput.classList.remove('is-valid')
        webUrlInput.classList.add('is-invalid')

        return false;
    }
}