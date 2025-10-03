  function getFormvalue(event) {
            // Prevent the form from submitting and refreshing the page
            event.preventDefault();
            
            // Get the form element
            const form = document.getElementById('form1');
            
            // Retrieve the values from the form inputs
            const firstName = form.elements['fname'].value;
            const lastName = form.elements['lname'].value;
            
            // Trim whitespace from both values to handle edge cases
            const trimmedFirstName = firstName.trim();
            const trimmedLastName = lastName.trim();
            
            // Concatenate to create full name
            const fullName = trimmedFirstName + ' ' + trimmedLastName;
            
            // Display alert with the full name
            alert(fullName);
            
            // Optional: Reset the form after submission
            // form.reset();
        }
